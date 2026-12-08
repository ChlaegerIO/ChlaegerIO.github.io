/**
 * Shared page frame: top bar and footer, styled by library/ui/theme.css.
 *
 * renderNav(activePage, basePath)
 *   activePage: 'home' | 'weather' | 'photography' | 'cv' | 'blog'
 *   basePath:   relative prefix to the site root ('' or '../../')
 * Fills #nav-placeholder with the top bar and #footer-placeholder with the footer.
 */

const SITE_LINKS = [
  { label: 'Email', href: 'mailto:timokleger@hotmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/timo-k-23a3591b7/' },
  { label: 'Instagram', href: 'https://www.instagram.com/tk_naturegallery/' },
  { label: 'GitHub', href: 'https://github.com/ChlaegerIO' },
  { label: 'Adobe Stock', href: 'https://stock.adobe.com/de/contributor/210079993/Kleger%20photography' },
];

function renderNav(activePage, basePath) {
  const b = basePath || '';
  const pages = [
    { id: 'weather', href: 'pages/weather/weather.html', de: 'Wetter', en: 'Weather' },
    { id: 'photography', href: 'pages/photography/photography.html', de: 'Fotografie', en: 'Photography' },
    { id: 'cv', href: 'pages/cv/cv.html', de: 'Lebenslauf', en: 'CV' },
  ];

  const nav = document.getElementById('nav-placeholder');
  if (nav) {
    const items = pages.map(p => `
      <li><a href="${b}${p.href}" data-de="${p.de}" data-en="${p.en}"${activePage === p.id ? ' aria-current="page"' : ''}>${p.de}</a></li>`).join('');
    nav.innerHTML = `
      <header class="topbar">
        <div class="wrap topbar__inner">
          <a class="topbar__brand" href="${b}index.html"${activePage === 'home' ? ' aria-current="page"' : ''}>
            <img src="${b}images/Logo_ohneSchrift.png" alt="">Timo Kleger
          </a>
          <button class="menu-btn" id="menuToggle" aria-label="Menu" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6h14M3 10h14M3 14h14"/></svg>
          </button>
          <ul class="topbar__nav" id="siteNav">
            ${items}
            <li class="topbar__tools">
              <button id="languageToggle" class="lang-toggle" onclick="toggleLanguage()" title="Switch to English"><span data-lang="de">DE</span> / <span data-lang="en">EN</span></button>
              <button id="themeToggle" class="theme-toggle" type="button" onclick="toggleTheme()" aria-label="Design wechseln">
                <svg class="theme-toggle__moon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1z"/></svg>
                <svg class="theme-toggle__sun" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="3"/><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"/></svg>
              </button>
            </li>
          </ul>
        </div>
      </header>`;

    const toggle = document.getElementById('menuToggle');
    const list = document.getElementById('siteNav');
    toggle.addEventListener('click', () => {
      const open = list.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
    });
    list.querySelectorAll('a').forEach(a => a.addEventListener('click', () => list.classList.remove('is-open')));
  }

  const footer = document.getElementById('footer-placeholder');
  if (footer) {
    const links = SITE_LINKS.map(l => `<li><a href="${l.href}"${l.href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${l.label}</a></li>`).join('');
    footer.innerHTML = `
      <footer class="footer">
        <div class="wrap footer__inner">
          <span>© <span class="num">${new Date().getFullYear()}</span> Timo Kleger</span>
          <ul class="footer__links">${links}</ul>
        </div>
      </footer>`;
  }

  if (typeof applyLanguage === 'function') {
    applyLanguage(localStorage.getItem('language') || 'de');
  }
  if (typeof syncThemeToggle === 'function') syncThemeToggle();
}
