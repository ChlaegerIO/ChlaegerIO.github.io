// Light / dark mode. Without a choice the page follows the system (theme.css, prefers-color-scheme).
// The button in the top bar (components/nav.js) stores an explicit choice in localStorage and sets
// html[data-theme], which theme.css already supports.
// Loaded in <head> without defer, so the stored theme applies before the page is drawn.
// Pages that depend on the theme (the Grafana embeds) listen for the 'themechange' event.

(function () {
  const KEY = 'theme';
  const root = document.documentElement;
  const systemDark = matchMedia('(prefers-color-scheme: dark)');

  function stored() {
    try { const t = localStorage.getItem(KEY); return t === 'light' || t === 'dark' ? t : null; }
    catch (e) { return null; }
  }

  // light or dark, as the page is drawn now
  function currentTheme() {
    return root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
  }

  function syncThemeToggle() {
    const button = document.getElementById('themeToggle');
    if (!button) return;
    const dark = currentTheme() === 'dark';
    let en = false;
    try { en = localStorage.getItem('language') === 'en'; } catch (e) { /* default German */ }
    const label = dark ? (en ? 'Switch to light mode' : 'Zum hellen Design wechseln')
                       : (en ? 'Switch to dark mode' : 'Zum dunklen Design wechseln');
    button.dataset.mode = dark ? 'dark' : 'light';
    button.setAttribute('aria-label', label);
    button.title = label;
  }

  function announce() {
    syncThemeToggle();
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: currentTheme() } }));
  }

  function toggleTheme() {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch (e) { /* choice holds for this page only */ }
    announce();
  }

  const initial = stored();
  if (initial) root.dataset.theme = initial;

  // no explicit choice: follow the system when it switches
  systemDark.addEventListener('change', () => { if (!stored()) announce(); });

  window.currentTheme = currentTheme;
  window.toggleTheme = toggleTheme;
  window.syncThemeToggle = syncThemeToggle;
})();
