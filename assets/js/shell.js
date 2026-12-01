// ============================================================
// ESSIMU UGANDA — SHARED THEME + MOBILE MENU
// assets/js/shell.js
//
// Load in <head> as a normal (blocking) script so the saved theme
// is applied before the page paints. Uses the same localStorage key
// the homepage has always used: "essimu-theme".
//
//   data-theme-toggle  -> button that switches light / dark
//   data-menu-open     -> button that opens #mobileNav
//   data-menu-close    -> button that closes #mobileNav
// ============================================================
(function () {
  var KEY = 'essimu-theme';
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function apply(theme) {
    var next = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    var icons = document.querySelectorAll('#themeToggle, .theme-toggle[data-theme-toggle]');
    for (var i = 0; i < icons.length; i++) icons[i].textContent = next === 'dark' ? '☀️' : '🌙';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#0d0d0f' : '#f8f8fc');
  }

  function closeMenu() {
    var menu = document.getElementById('mobileNav');
    if (menu) menu.classList.remove('open');
  }

  apply(saved());

  document.addEventListener('DOMContentLoaded', function () {
    apply(saved() || root.getAttribute('data-theme'));
  });

  document.addEventListener('click', function (event) {
    var target = event.target.closest ? event.target : event.target.parentElement;
    if (!target) return;

    if (target.closest('[data-theme-toggle]')) {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: applies to this page only */ }
      apply(next);
    } else if (target.closest('[data-menu-open]')) {
      var menu = document.getElementById('mobileNav');
      if (menu) menu.classList.add('open');
    } else if (target.closest('[data-menu-close]') || target.closest('#mobileNav a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenu();
  });

  // Keep other open tabs, and pages restored with the Back button, in step.
  window.addEventListener('storage', function (event) {
    if (event.key === KEY) apply(event.newValue);
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) apply(saved());
  });
})();
