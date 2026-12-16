/* Design 4 Overrides: Mobile bottom dock sub-page active mapping */
(function () {
  'use strict';

  function syncDockActiveState() {
    var path = window.location.pathname || '';
    var page = (path.split('/').pop() || 'index.html').toLowerCase();
    if (!page || page === '') page = 'index.html';

    var dockTarget = page;
    if (page === 'artist-detail.html' || page === 'stages.html') dockTarget = 'artists.html';
    else if (page === 'search.html') dockTarget = 'practical-info.html';

    document.querySelectorAll('.bottom-nav-dock a.bottom-dock-item').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
      var match = href === dockTarget;
      a.classList.toggle('active', match);
      a.classList.toggle('is-active', match);
      if (match) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    document.querySelectorAll('.fod-mobile-tickets-btn').forEach(function (a) {
      var match = page === 'tickets.html';
      a.classList.toggle('active', match);
      a.classList.toggle('is-active', match);
      if (match) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    var headerTarget = page;
    if (page === 'artist-detail.html') headerTarget = 'artists.html';
    else if (page === 'search.html') headerTarget = 'practical-info.html';

    document.querySelectorAll('header nav a.eb-nav-link').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
      var match = href === headerTarget;
      a.classList.toggle('active', match);
      a.classList.toggle('is-active', match);
      if (match) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    document.querySelectorAll('header a.eb-logo').forEach(function (a) {
      var match = headerTarget === 'index.html';
      a.classList.toggle('active', match);
      a.classList.toggle('is-active', match);
      if (match) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function getSearchDict() {
    var lang = typeof window.getFestivalLang === 'function' ? window.getFestivalLang() : 'en';
    var i18n = window.FESTIVAL_I18N || {};
    var dict = i18n[lang] || i18n.en || {};
    var isCs = lang === 'cs';
    return {
      openLabel: dict['nav.search_toggle'] || (isCs ? 'Otevřít vyhledávání' : 'Open search'),
      closeLabel: dict['nav.search_close'] || (isCs ? 'Zavřít vyhledávání' : 'Close search'),
      placeholder: dict['nav.search_placeholder'] || (isCs ? 'Hledat interprety, pódia, info...' : 'Search artists, stages, info...'),
      submitLabel: dict['nav.search_submit'] || (isCs ? 'Vyhledat' : 'Submit search')
    };
  }

  function initExpandableNavSearch() {
    var root = document.querySelector('[data-nav-search]');
    if (!root || root.dataset.navSearchBound === '1') return;
    root.dataset.navSearchBound = '1';

    var toggleBtn = root.querySelector('.eb-nav-search-toggle');
    var form = root.querySelector('.eb-nav-search-form');
    var input = root.querySelector('.eb-nav-search-input');
    var submitBtn = root.querySelector('.eb-nav-search-submit');
    if (!toggleBtn || !form || !input) return;

    function syncLabels() {
      var isOpen = root.classList.contains('is-open');
      var copy = getSearchDict();
      toggleBtn.setAttribute('aria-label', isOpen ? copy.closeLabel : copy.openLabel);
      toggleBtn.setAttribute('title', isOpen ? copy.closeLabel : copy.openLabel);
      input.setAttribute('placeholder', copy.placeholder);
      if (submitBtn) submitBtn.setAttribute('aria-label', copy.submitLabel);
    }

    function setOpen(nextOpen, opts) {
      var options = opts || {};
      root.classList.toggle('is-open', nextOpen);
      toggleBtn.setAttribute('aria-expanded', String(nextOpen));
      form.setAttribute('aria-hidden', String(!nextOpen));
      if (nextOpen) {
        input.removeAttribute('tabindex');
        if (submitBtn) submitBtn.removeAttribute('tabindex');
        if (options.focusInput !== false) {
          input.focus();
          setTimeout(function () { if (root.classList.contains('is-open')) input.focus(); }, 30);
        }
      } else {
        input.setAttribute('tabindex', '-1');
        if (submitBtn) submitBtn.setAttribute('tabindex', '-1');
        if (options.returnFocus) {
          toggleBtn.focus();
        }
      }
      syncLabels();
    }

    // Initialize collapsed state cleanly
    setOpen(false, { focusInput: false });

    toggleBtn.addEventListener('click', function () {
      var isOpen = root.classList.contains('is-open');
      setOpen(!isOpen, { focusInput: !isOpen, returnFocus: false });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = (input.value || '').trim();
      if (!q) {
        window.location.href = 'search.html';
        return;
      }
      window.location.href = 'search.html?q=' + encodeURIComponent(q);
    });

    document.addEventListener('click', function (e) {
      if (!root.classList.contains('is-open')) return;
      if (e.target && !root.contains(e.target)) {
        setOpen(false, { returnFocus: false });
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('is-open')) {
        e.preventDefault();
        setOpen(false, { returnFocus: true });
        return;
      }
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) {
        return;
      }
      if ((e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        var pageSearch = document.getElementById('global-search-input') || document.getElementById('artist-search-input');
        if (!pageSearch) {
          e.preventDefault();
          e.stopImmediatePropagation();
          setOpen(true, { focusInput: true });
        }
      }
    }, true);

    window.addEventListener('languageChanged', function () {
      setTimeout(syncLabels, 0);
    });
  }

  function initFloatingBackToTop() {
    if (document.getElementById('eb-floating-top-btn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'eb-floating-top-btn';
    btn.className = 'eb-floating-top-btn';
    btn.setAttribute('data-footer-top', 'true');
    btn.setAttribute('aria-hidden', 'true');
    btn.setAttribute('tabindex', '-1');
    btn.innerHTML = '<span aria-hidden="true">↑</span><span class="eb-floating-top-label"></span>';
    document.body.appendChild(btn);

    var labelEl = btn.querySelector('.eb-floating-top-label');

    function syncLabel() {
      var lang = typeof window.getFestivalLang === 'function' ? window.getFestivalLang() : 'en';
      var i18n = window.FESTIVAL_I18N || {};
      var dict = i18n[lang] || i18n.en || {};
      var isCs = lang === 'cs';
      var shortText = dict['fod_footer_top_short'] || (isCs ? 'Nahoru' : 'Top');
      if (labelEl) labelEl.textContent = shortText;
      btn.setAttribute('aria-label', isCs ? 'Zpět nahoru na začátek stránky' : 'Back to top of page');
    }

    var ticking = false;
    function updateVisibility() {
      ticking = false;
      var show = (window.scrollY || document.documentElement.scrollTop || 0) > 360;
      btn.classList.toggle('is-visible', show);
      btn.setAttribute('aria-hidden', String(!show));
      if (show) btn.removeAttribute('tabindex');
      else btn.setAttribute('tabindex', '-1');
    }

    syncLabel();
    updateVisibility();

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateVisibility);
      }
    }, { passive: true });

    window.addEventListener('languageChanged', function () {
      setTimeout(syncLabel, 0);
    });
  }

  function syncHeaderThemeIcon() {
    var rootTheme = document.documentElement.getAttribute('data-theme');
    var isDark = rootTheme === 'dark';
    var svg = isDark
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
      : '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    document.querySelectorAll('.eb-header-actions .fod-theme-btn .theme-icon').forEach(function (iconEl) {
      iconEl.innerHTML = svg;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncHeaderThemeIcon();
    setTimeout(syncDockActiveState, 0);
    setTimeout(syncHeaderThemeIcon, 0);
    initExpandableNavSearch();
    initFloatingBackToTop();
  });
  window.addEventListener('themeChanged', function () {
    syncHeaderThemeIcon();
    setTimeout(syncHeaderThemeIcon, 0);
  });
  window.addEventListener('languageChanged', function () {
    setTimeout(syncDockActiveState, 0);
    setTimeout(syncHeaderThemeIcon, 0);
  });
})();
