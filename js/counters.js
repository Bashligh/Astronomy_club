/* ==========================================================================
   COUNTERS · animate the seven statistics once, when first scrolled into view
   --------------------------------------------------------------------------
   Values come from SITE.stats (js/content.js). Persian uses Persian digits
   via Intl.NumberFormat and re-renders on language change. The animation runs
   once per page visit and is skipped entirely for prefers-reduced-motion.
   ========================================================================== */
(() => {
  'use strict';

  const SITE = window.SITE;
  const grid = document.getElementById('numbersGrid');
  if (!SITE || !grid) return;

  const cards = Array.from(grid.querySelectorAll('[data-stat]'));
  const duration = 1500;
  const stagger = 90;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let animated = false;

  function config(id) {
    return SITE.stats.find((stat) => stat.id === id);
  }

  function valueElement(card) {
    return card.querySelector('[data-stat-value]');
  }

  function render(card, value) {
    const el = valueElement(card);
    if (el) el.textContent = SITE.num(Math.round(value));
  }

  function renderNotes() {
    const lang = SITE.getLanguage();
    cards.forEach((card) => {
      const stat = config(card.getAttribute('data-stat'));
      const note = card.querySelector('[data-stat-note]');
      if (!stat || !note) return;
      note.textContent = SITE.t(stat.confirmed ? 'numbers.confirmed' : 'numbers.provisional', lang);
      note.classList.toggle('is-confirmed', Boolean(stat.confirmed));
    });
  }

  function renderFinal() {
    cards.forEach((card) => {
      const stat = config(card.getAttribute('data-stat'));
      if (!stat) return;
      render(card, stat.value);
    });
  }

  function animate() {
    if (animated) return;
    animated = true;

    if (reduceMotion) {
      renderFinal();
      return;
    }

    const start = performance.now();

    function frame(now) {
      const elapsed = now - start;
      let pending = false;

      cards.forEach((card, index) => {
        const stat = config(card.getAttribute('data-stat'));
        if (!stat) return;

        const local = Math.min(1, Math.max(0, (elapsed - index * stagger) / duration));
        if (local < 1) pending = true;

        /* easeOutCubic: quick start, gentle settle */
        const eased = 1 - Math.pow(1 - local, 3);
        render(card, stat.value * eased);
      });

      if (pending) window.requestAnimationFrame(frame);
      else renderFinal();
    }

    window.requestAnimationFrame(frame);
  }

  renderNotes();
  if (!animated) cards.forEach((card) => render(card, 0));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    animated = true;
    renderFinal();
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        animate();
      },
      { threshold: 0.1 }
    );
    observer.observe(grid);
  }

  window.addEventListener('site:language', () => {
    renderNotes();
    if (animated) renderFinal();
    else cards.forEach((card) => render(card, 0));
  });
})();
