(() => {
  'use strict';

  const root = document.documentElement;
  const preferenceKey = 'portfolio-theme';
  let preference = null;
  let themeSwitch;
  let switchLabel;
  let autoButton;
  let clockTimer;

  function readPreference() {
    try {
      const value = localStorage.getItem(preferenceKey);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  function renderTheme() {
    const hour = new Date().getHours();
    const theme = preference ?? (hour >= 6 && hour < 18 ? 'light' : 'dark');
    const changed = root.dataset.theme !== theme;
    if (changed) root.dataset.theme = theme;
    if (themeSwitch) {
      themeSwitch.setAttribute('aria-checked', String(theme === 'dark'));
      switchLabel.textContent = theme === 'dark' ? 'Night' : 'Light';
      autoButton.hidden = preference === null;
    }
    if (changed) window.dispatchEvent(new Event('portfolio:theme-change'));
  }

  function syncWithClock() {
    window.clearTimeout(clockTimer);
    renderTheme();
    if (!preference && !document.hidden) {
      const minute = 60_000;
      clockTimer = window.setTimeout(syncWithClock, minute - Date.now() % minute);
    }
  }

  function selectTheme(value) {
    preference = value;
    try {
      if (value === null) localStorage.removeItem(preferenceKey);
      else localStorage.setItem(preferenceKey, value);
    } catch { /* Keep the selection for this page when storage is unavailable. */ }
    syncWithClock();
  }

  // Resolve the clock and any saved preference before the portfolio is painted.
  preference = readPreference();
  renderTheme();

  document.addEventListener('DOMContentLoaded', () => {
    themeSwitch = document.getElementById('theme-switch');
    switchLabel = themeSwitch.querySelector('.theme-switch-label');
    autoButton = document.getElementById('theme-auto');
    syncWithClock();
    themeSwitch.closest('.theme-control').hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('theme-ready')));

    themeSwitch.addEventListener('click', () => {
      selectTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
    autoButton.addEventListener('click', () => {
      themeSwitch.focus({ preventScroll: true });
      selectTheme(null);
    });
    document.addEventListener('visibilitychange', syncWithClock);
    window.addEventListener('focus', syncWithClock);
    window.addEventListener('pageshow', syncWithClock);
    window.addEventListener('storage', event => {
      if (event.storageArea !== localStorage || (event.key !== preferenceKey && event.key !== null)) return;
      preference = readPreference();
      syncWithClock();
    });
  }, { once: true });
})();
