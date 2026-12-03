/* ==========================================================================
   MAIN · navigation, reveal, event programme, menu, fullscreen
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.remove('no-js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('progressBar');
  const heroBg = document.querySelector('[data-parallax]');
  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
  const sectionIds = ['about', 'fields', 'numbers', 'events', 'projects', 'roadmap', 'team', 'news', 'join'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((section) => section && !section.hidden);

  /* ---------------------------------------------------------------- scroll */
  let ticking = false;

  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset || 0;

    if (header) header.classList.toggle('is-scrolled', y > 18);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      progress.style.width = pct.toFixed(2) + '%';
    }

    const probe = y + window.innerHeight * 0.36;
    let currentId = '';
    for (const section of sections) {
      if (section.offsetTop <= probe) currentId = section.id;
    }
    for (const link of navLinks) {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + currentId);
    }

    if (heroBg && !reduceMotion && y < window.innerHeight * 1.25) {
      const shift = Math.min(y, window.innerHeight) * -0.08;
      heroBg.style.transform = 'translate3d(0, ' + shift.toFixed(2) + 'px, 0)';
    }

    ticking = false;
  }

  function requestScrollUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  updateScrollUI();

  /* ---------------------------------------------------------------- reveal */
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));

  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* --------------------------------------------------------- event programme */
  const eventButtons = Array.from(document.querySelectorAll('[data-event]'));
  const eventImages = Array.from(document.querySelectorAll('[data-event-img]'));
  const eventCaption = document.getElementById('eventCaption');
  const eventIndex = document.getElementById('eventMediaIndex');

  function captionFor(button) {
    if (!button) return '';
    const key = button.getAttribute('data-caption-key');
    if (key && window.SITE && typeof window.SITE.t === 'function') return window.SITE.t(key);
    return button.getAttribute('data-caption') || '';
  }

  function refreshEventCaption(index) {
    const button = eventButtons[index];
    if (eventCaption && button) eventCaption.textContent = captionFor(button);
  }

  function selectEvent(index, moveFocus) {
    if (!eventButtons.length) return;
    const safeIndex = ((index % eventButtons.length) + eventButtons.length) % eventButtons.length;

    eventButtons.forEach((btn, i) => {
      const active = i === safeIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    eventImages.forEach((img, i) => {
      img.classList.toggle('is-active', i === safeIndex);
    });

    const btn = eventButtons[safeIndex];
    refreshEventCaption(safeIndex);
    if (eventIndex) {
      const label = String(safeIndex + 1).padStart(2, '0') + ' / ' +
        String(eventButtons.length).padStart(2, '0');
      eventIndex.textContent = window.SITE && typeof window.SITE.digits === 'function'
        ? window.SITE.digits(label)
        : label;
    }

    if (moveFocus) btn.focus();
  }

  eventButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => selectEvent(index, false));
    btn.addEventListener('keydown', (event) => {
      const forward = event.key === 'ArrowDown' || event.key === 'ArrowRight';
      const backward = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
      if (!forward && !backward) return;
      event.preventDefault();
      selectEvent(index + (forward ? 1 : -1), true);
    });
  });

  /* ------------------------------------------------------------ mobile menu */
  const menuBtn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  let lastFocused = null;
  let closeTimer = null;

  function setMenu(open, restoreFocus) {
    if (!menu || !menuBtn) return;
    window.clearTimeout(closeTimer);

    if (open) {
      lastFocused = document.activeElement;
      menu.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
      window.requestAnimationFrame(() => {
        menu.classList.add('is-open');
        const firstLink = menu.querySelector('a:not([hidden])');
        if (firstLink) firstLink.focus();
      });
    } else {
      menu.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
      closeTimer = window.setTimeout(() => {
        menu.hidden = true;
      }, 360);
      if (restoreFocus !== false && lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => {
      setMenu(menu.hidden);
    });

    Array.from(menu.querySelectorAll('a')).forEach((link) => {
      link.addEventListener('click', () => setMenu(false, false));
    });

    document.addEventListener('keydown', (event) => {
      if (menu.hidden) return;

      if (event.key === 'Escape') {
        setMenu(false);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusables = [menuBtn].concat(Array.from(menu.querySelectorAll('a:not([hidden])')));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 1121px)');
    const closeOnDesktop = (event) => {
      if (event.matches && !menu.hidden) setMenu(false, false);
    };
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', closeOnDesktop);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(closeOnDesktop);
    }
  }

  /* --------------------------------------------------------------- fullscreen */
  const fullscreenBtn = document.getElementById('fullscreenBtn');

  function toggleFullscreen() {
    if (!document.fullscreenEnabled) return;
    const task = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();

    if (task && typeof task.catch === 'function') task.catch(() => {});
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', toggleFullscreen);

    function labelFullscreen() {
      const active = Boolean(document.fullscreenElement);
      const key = active ? 'a11y.fullscreenExit' : 'a11y.fullscreen';
      const label = window.SITE && typeof window.SITE.t === 'function'
        ? window.SITE.t(key)
        : (active ? 'Exit fullscreen presentation mode' : 'Enter fullscreen presentation mode');
      fullscreenBtn.setAttribute('aria-label', label);
      fullscreenBtn.title = label;
    }

    document.addEventListener('fullscreenchange', labelFullscreen);
    window.addEventListener('site:language', labelFullscreen);
    labelFullscreen();
  }

  /* Re-render language-dependent media captions after a switch. */
  window.addEventListener('site:language', () => {
    const activeButton = eventButtons.findIndex((btn) => btn.classList.contains('is-active'));
    refreshEventCaption(activeButton < 0 ? 0 : activeButton);
    if (eventIndex && activeButton >= 0) {
      const label = String(activeButton + 1).padStart(2, '0') + ' / ' +
        String(eventButtons.length).padStart(2, '0');
      eventIndex.textContent = window.SITE && typeof window.SITE.digits === 'function'
        ? window.SITE.digits(label)
        : label;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() !== 'f' || event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
    toggleFullscreen();
  });
})();
