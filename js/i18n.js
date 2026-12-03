/* ==========================================================================
   I18N · instant language switching, RTL/LTR direction, persistence
   --------------------------------------------------------------------------
   English is the fallback for every key. Persian strings live in
   js/content.js under SITE.i18n.fa. The chosen language is stored in
   localStorage and restored before the page is painted.
   ========================================================================== */
(() => {
  'use strict';

  const SITE = window.SITE;
  if (!SITE) return;

  const root = document.documentElement;
  const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  let current = SITE.defaultLanguage === 'fa' ? 'fa' : 'en';

  /* -------------------------------------------------------------- utilities */
  function translate(key, lang) {
    const dictionary = SITE.i18n[lang || current] || SITE.i18n.en;
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) return dictionary[key];
    return SITE.i18n.en[key] !== undefined ? SITE.i18n.en[key] : key;
  }

  function digits(value, lang) {
    const text = String(value);
    if ((lang || current) !== 'fa') return text;
    return text.replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
  }

  function formatNumber(value, lang) {
    const selected = lang || current;
    try {
      return new Intl.NumberFormat(selected === 'fa' ? 'fa-IR' : 'en-US').format(value);
    } catch (error) {
      return digits(value, selected);
    }
  }

  function readStoredLanguage() {
    try {
      const stored = window.localStorage.getItem(SITE.storageKey);
      if (stored && SITE.languages.indexOf(stored) !== -1) return stored;
    } catch (error) { /* storage may be unavailable (private mode) */ }
    return null;
  }

  function storeLanguage(lang) {
    try {
      window.localStorage.setItem(SITE.storageKey, lang);
    } catch (error) { /* non-fatal: language still switches for this visit */ }
  }

  /* ------------------------------------------------------------- translators */
  function applyText(lang) {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = translate(el.getAttribute('data-i18n'), lang);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = translate(el.getAttribute('data-i18n-html'), lang);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      el.setAttribute('alt', translate(el.getAttribute('data-i18n-alt'), lang));
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
        const parts = pair.split(':');
        if (parts.length !== 2) return;
        el.setAttribute(parts[0].trim(), translate(parts[1].trim(), lang));
      });
    });

    /* Decorative sequence numbers: 02 ↔ ۰۲ */
    document.querySelectorAll('[data-num]').forEach((el) => {
      el.textContent = digits(el.getAttribute('data-num'), lang);
    });

    /* The mobile menu's contact link follows the hidden News section. */
    const newsEnabled = Boolean(SITE.features && SITE.features.news);
    document.querySelectorAll('[data-nav-join-num]').forEach((el) => {
      const value = newsEnabled ? '10' : '09';
      el.setAttribute('data-num', value);
      el.textContent = digits(value, lang);
    });
  }

  function applyDocumentMeta(lang) {
    document.title = translate('meta.title', lang);
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', translate('meta.description', lang));
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', translate('meta.title', lang));
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', translate('meta.description', lang));
  }

  function applyTeam(lang) {
    document.querySelectorAll('[data-team-name]').forEach((el) => {
      const member = SITE.team[Number(el.getAttribute('data-team-name'))];
      if (!member || !member.name) return;
      el.textContent = member.name[lang] || member.name.en;
    });

    document.querySelectorAll('[data-team-role]').forEach((el) => {
      const member = SITE.team[Number(el.getAttribute('data-team-role'))];
      if (!member || !member.role) return;
      el.textContent = member.role[lang] || member.role.en;
    });

    document.querySelectorAll('[data-team-img]').forEach((el) => {
      const member = SITE.team[Number(el.getAttribute('data-team-img'))];
      if (!member) return;

      if (member.pending) {
        const position = String(SITE.team.indexOf(member) + 1).padStart(2, '0');
        el.setAttribute('alt', translate('team.pending.alt', lang) + ' ' + digits(position, lang));
      } else {
        const name = member.name[lang] || member.name.en;
        const role = member.role[lang] || member.role.en;
        el.setAttribute('alt', name + ' — ' + role);
      }
    });
  }

  function applyLinks(lang) {
    document.querySelectorAll('[data-link]').forEach((card) => {
      const key = card.getAttribute('data-link');
      const info = SITE.links[key] || {};
      const status = card.querySelector('[data-link-status]');
      const hasUrl = typeof info.url === 'string' && info.url.trim() !== '';

      if (hasUrl) {
        card.setAttribute('href', info.url.trim());
        card.setAttribute('target', '_blank');
        card.setAttribute('rel', 'noopener noreferrer');
        card.removeAttribute('aria-disabled');
        card.classList.remove('is-pending');
        card.classList.add('is-ready');
        card.setAttribute('aria-label',
          translate(key === 'join' ? 'join.membership' : 'join.' + key, lang) + ' — ' + translate('join.open', lang));
        if (status) status.textContent = info.handle || translate('join.open', lang);
      } else {
        card.removeAttribute('href');
        card.removeAttribute('target');
        card.removeAttribute('rel');
        card.removeAttribute('aria-label');
        card.setAttribute('aria-disabled', 'true');
        card.classList.add('is-pending');
        card.classList.remove('is-ready');
        if (status) status.textContent = translate('join.pending', lang);
      }
    });
  }

  function applyLanguageSwitch(lang) {
    document.querySelectorAll('[data-lang]').forEach((button) => {
      const active = button.getAttribute('data-lang') === lang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function applyNewsFlag() {
    const enabled = Boolean(SITE.features && SITE.features.news);

    /* The section itself is preserved and merely hidden, so re-enabling the
       flag restores it without touching markup. Navigation entries are removed
       entirely while it is off, so they cannot appear in any menu. */
    document.querySelectorAll('[data-feature-news]').forEach((el) => {
      el.hidden = !enabled;
    });

    if (!enabled) {
      document.querySelectorAll('[data-nav-news]').forEach((el) => el.remove());
    } else {
      document.querySelectorAll('[data-nav-news]').forEach((el) => { el.hidden = false; });
    }
  }

  /* ------------------------------------------------------------------ public */
  function setLanguage(lang, options) {
    const next = SITE.languages.indexOf(lang) === -1 ? 'en' : lang;
    current = next;

    root.setAttribute('lang', next);
    root.setAttribute('dir', next === 'fa' ? 'rtl' : 'ltr');

    applyText(next);
    applyDocumentMeta(next);
    applyTeam(next);
    applyLinks(next);
    applyLanguageSwitch(next);

    if (!options || options.persist !== false) storeLanguage(next);

    window.dispatchEvent(new CustomEvent('site:language', { detail: { lang: next } }));
  }

  SITE.t = translate;
  SITE.num = formatNumber;
  SITE.digits = digits;
  SITE.getLanguage = () => current;
  SITE.setLanguage = setLanguage;

  /* -------------------------------------------------------------------- init */
  const stored = readStoredLanguage();
  setLanguage(stored || (SITE.defaultLanguage === 'fa' ? 'fa' : 'en'), { persist: false });
  applyNewsFlag();

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      const lang = button.getAttribute('data-lang');
      if (lang === current) return;
      setLanguage(lang);
    });
  });
})();
