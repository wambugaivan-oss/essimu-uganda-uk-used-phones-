// ============================================================
// ESSIMU UGANDA — SHARED THEME + MOBILE MENU
// assets/js/shell.js
//
// Load in <head> as a normal (blocking) script so the saved theme
// is applied before the page paints. Uses the same localStorage key
// the homepage has always used: "essimu-theme".
//
//   .theme-toggle / .menu-theme buttons are replaced by a Light / Dark / Midnight selector
//   data-menu-open     -> button that opens #mobileNav
//   data-menu-close    -> button that closes #mobileNav
// ============================================================
(function () {
  var KEY = 'essimu-theme';
  var THEMES = ['light', 'dark', 'midnight'];
  var META = { light: '#f8f8fc', dark: '#0d0d0f', midnight: '#0a1226' };
  var LABEL = { light: 'Light', dark: 'Dark', midnight: 'Midnight' };
  var ICON = {
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    midnight: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/><path d="M17 3l.8 1.9L20 5.7l-2.2.8L17 8.4l-.8-1.9-2.2-.8 2.2-.8zM21 9l.5 1.2 1.2.5-1.2.5L21 12.4l-.5-1.2-1.2-.5 1.2-.5z"/></svg>'
  };
  var root = document.documentElement;

  // Load the theme colours once, before the first paint.
  if (!document.getElementById('essimu-themes-css')) {
    var link = document.createElement('link');
    link.id = 'essimu-themes-css';
    link.rel = 'stylesheet';
    link.href = '/assets/css/themes.css';
    (document.head || root).appendChild(link);
  }

  // Premium visual layer (appearance only). Delete this block to undo it.
  if (!document.getElementById('essimu-premium-css')) {
    var premium = document.createElement('link');
    premium.id = 'essimu-premium-css';
    premium.rel = 'stylesheet';
    premium.href = '/assets/css/premium.css';
    (document.head || root).appendChild(premium);
  }

  function saved() {
    try {
      var value = localStorage.getItem(KEY);
      return THEMES.indexOf(value) > -1 ? value : null;
    } catch (e) { return null; }
  }

  // First visit: follow the device appearance; light is the fallback.
  function preferred() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    } catch (e) { /* no matchMedia */ }
    return 'light';
  }

  function current() { return saved() || preferred(); }

  function syncSwitches(theme) {
    var buttons = document.querySelectorAll('.theme-switch [data-theme-set]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-checked', buttons[i].getAttribute('data-theme-set') === theme ? 'true' : 'false');
      buttons[i].tabIndex = buttons[i].getAttribute('data-theme-set') === theme ? 0 : -1;
    }
  }

  function apply(theme) {
    var next = THEMES.indexOf(theme) > -1 ? theme : 'light';
    root.setAttribute('data-theme', next);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', META[next]);
    syncSwitches(next);
  }

  // Smooth cross-fade, only for the moment of switching.
  function choose(theme) {
    root.classList.add('theme-fade');
    try { localStorage.setItem(KEY, theme); } catch (e) { /* private mode: applies to this page only */ }
    apply(theme);
    window.setTimeout(function () { root.classList.remove('theme-fade'); }, 350);
  }

  function buildSwitch(menu) {
    var box = document.createElement('div');
    box.className = 'theme-switch' + (menu ? ' theme-switch--menu' : '');
    box.setAttribute('role', 'radiogroup');
    box.setAttribute('aria-label', 'Colour theme');
    box.innerHTML = THEMES.map(function (name) {
      return '<button type="button" role="radio" aria-checked="false" data-theme-set="' + name + '" title="' + LABEL[name] + ' mode" aria-label="' + LABEL[name] + ' mode">' +
        ICON[name] + '<span class="ts-label">' + LABEL[name] + '</span></button>';
    }).join('');
    return box;
  }

  // Replace the old single toggle buttons with the three-way selector.
  function mountSwitches() {
    var old = document.querySelectorAll('button.theme-toggle, button.menu-theme');
    for (var i = 0; i < old.length; i++) {
      var menu = old[i].classList.contains('menu-theme');
      old[i].parentNode.replaceChild(buildSwitch(menu), old[i]);
    }
    syncSwitches(root.getAttribute('data-theme'));
  }

  function closeMenu() {
    var menu = document.getElementById('mobileNav');
    if (menu) menu.classList.remove('open');
  }

  apply(current());

  document.addEventListener('DOMContentLoaded', function () {
    mountSwitches();
    apply(current());
  });

  document.addEventListener('click', function (event) {
    var target = event.target.closest ? event.target : event.target.parentElement;
    if (!target) return;

    var picked = target.closest('[data-theme-set]');
    if (picked) {
      choose(picked.getAttribute('data-theme-set'));
    } else if (target.closest('[data-menu-open]')) {
      var menu = document.getElementById('mobileNav');
      if (menu) menu.classList.add('open');
    } else if (target.closest('[data-menu-close]') || target.closest('#mobileNav a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (event) {
    // Arrow keys move between the three theme options.
    var group = event.target.closest && event.target.closest('.theme-switch');
    if (group && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
      var at = THEMES.indexOf(event.target.getAttribute('data-theme-set'));
      var to = THEMES[(at + (event.key === 'ArrowRight' ? 1 : THEMES.length - 1)) % THEMES.length];
      choose(to);
      var focus = group.querySelector('[data-theme-set="' + to + '"]');
      if (focus) focus.focus();
      event.preventDefault();
      return;
    }
    if (event.key === 'Escape') closeMenu();
  });

  // Keep other open tabs, and pages restored with the Back button, in step.
  window.addEventListener('storage', function (event) {
    if (event.key === KEY) apply(event.newValue || preferred());
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) apply(current());
  });
})();

// ------------------------------------------------------------
// Metricool website tracking (analytics). Loaded after the page
// has finished loading so it never slows the first view.
// Runs on every public page because they all load this file;
// the private admin page does not, so it is not tracked.
// ------------------------------------------------------------
(function () {
  var HASH = '7ab8067be6879425e3f5fa3b953a5a7b';
  function start() {
    if (window.__metricoolLoaded) return;
    window.__metricoolLoaded = true;
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://tracker.metricool.com/resources/be.js';
    script.onload = function () {
      try { window.beTracker.t({ hash: HASH }); } catch (e) { /* tracking must never break the page */ }
    };
    (document.head || document.documentElement).appendChild(script);
  }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', function () { window.setTimeout(start, 300); });
})();

// ------------------------------------------------------------
// Sitewide repair links. Public pages load this shared shell,
// so both repair hubs appear in every page footer.
// ------------------------------------------------------------
(function () {
  function addRepairFooterLinks() {
    var footer = document.querySelector('footer.site-footer, footer');
    if (!footer) return;
    var columns = Array.prototype.slice.call(footer.querySelectorAll('.footer-col'));
    var services = columns.find(function (col) {
      var heading = col.querySelector('.footer-col-title');
      return heading && /shop\s*&\s*services/i.test(heading.textContent || '');
    });
    if (!services) {
      var grid = footer.querySelector('.footer-grid');
      if (!grid) return;
      services = document.createElement('div');
      services.className = 'footer-col';
      var heading = document.createElement('div');
      heading.className = 'footer-col-title';
      heading.textContent = 'Repair Services';
      services.appendChild(heading);
      grid.appendChild(services);
    }
    [
      ['/repair/samsung', 'Samsung Repairs'],
      ['/repair/apple', 'Apple & iPhone Repairs'],
      ['/foldable-phone-repairs', 'Fold & Flip Screen Repairs']
    ].forEach(function (item) {
      if (services.querySelector('a[href="' + item[0] + '"]')) return;
      var link = document.createElement('a');
      link.href = item[0];
      link.textContent = item[1];
      services.appendChild(link);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addRepairFooterLinks);
  else addRepairFooterLinks();
})();


// ------------------------------------------------------------
// Google Analytics 4 — sitewide measurement
// Loads on every public page through this shared shell.
// ------------------------------------------------------------
(function () {
  var ID = 'G-4LVJRL1YMP';
  if (window.__essimuGa4Loaded) return;
  window.__essimuGa4Loaded = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID);
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
  (document.head || document.documentElement).appendChild(script);
})();


// ------------------------------------------------------------
// GA4 enquiry tracking — WhatsApp and phone link clicks
// Uses delegated clicks so dynamically rendered product links
// are included without changing individual page components.
// ------------------------------------------------------------
(function () {
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[href]') : null;
    if (!link || typeof window.gtag !== 'function') return;

    var href = (link.getAttribute('href') || '').trim().toLowerCase();
    var isWhatsApp = /^(https?:)?\\/\\/(wa\\.me|api\\.whatsapp\\.com|web\\.whatsapp\\.com)\\//.test(href);
    var isPhone = href.indexOf('tel:') === 0;
    if (!isWhatsApp && !isPhone) return;

    window.gtag('event', isWhatsApp ? 'essimu_whatsapp_click' : 'essimu_phone_click', {
      link_text: (link.innerText || link.getAttribute('aria-label') || '').trim().slice(0, 100),
      link_type: isWhatsApp ? 'whatsapp' : 'phone',
      page_path: window.location.pathname
    });
  });
})();

// ------------------------------------------------------------
// Google Merchant Center — Customer Reviews store widget
// Optional sitewide widget; it never blocks checkout or navigation.
// ------------------------------------------------------------
(function () {
  if (window.__essimuMerchantWidgetLoaded) return;
  window.__essimuMerchantWidgetLoaded = true;
  var script = document.createElement('script');
  script.id = 'merchantWidgetScript';
  script.src = 'https://www.gstatic.com/shopping/merchant/merchantwidget.js';
  script.defer = true;
  script.addEventListener('load', function () {
    try {
      if (window.merchantwidget && typeof window.merchantwidget.start === 'function') {
        window.merchantwidget.start({
          merchant_id: 5946980965,
          region: 'UG',
          position: 'LEFT_BOTTOM',
          sideMargin: 24,
          bottomMargin: 24,
          mobileSideMargin: 16,
          mobileBottomMargin: 70
        });
      }
    } catch (error) {
      console.warn('Google Merchant Center store widget could not start.', error);
    }
  });
  (document.head || document.documentElement).appendChild(script);
})();
