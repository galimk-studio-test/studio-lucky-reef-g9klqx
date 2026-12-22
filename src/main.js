import './styles.css';

// Static heading widget: no external data or runtime dependencies.
const app = document.querySelector('#app');
const body = document.createElement('main');
body.className = 'widget-body';
body.setAttribute('aria-label', 'Studio One widget');
const heading = document.createElement('h1');
heading.textContent = 'Studio One';
body.append(heading);
app.replaceChildren(body);

// Keep theme changes responsive; the heading uses CSS tokens directly.
const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
const onColorSchemeChange = () => app.classList.toggle('system-dark', colorScheme.matches);
if (typeof colorScheme.addEventListener === 'function') {
  colorScheme.addEventListener('change', onColorSchemeChange);
}
const themeObserver = new MutationObserver(() => {
  app.dataset.platformTheme = document.documentElement.getAttribute('data-theme') || '';
});
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

// FDC3 is optional for this non-entity widget; listen defensively and do not rebroadcast.
if (typeof window.fdc3 !== 'undefined') {
  try {
    window.fdc3.addContextListener('fdc3.instrument', (context) => {
      try {
        // No instrument-dependent content in this widget.
        void context;
      } catch {
        // Ignore malformed or unsupported context.
      }
    });
  } catch {
    // Widget remains usable when FDC3 is unavailable.
  }
}
