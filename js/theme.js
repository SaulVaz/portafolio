(() => {
  'use strict';
  const portfolio = window.Portfolio = window.Portfolio || {};

  // El tema inicial ya se aplica en <head>; aqui solo se maneja el boton.
  portfolio.initTheme = function () {
    const button = document.getElementById('themeBtn');
    const root = document.documentElement;
    if (!button) return;

    function labelFor(theme) {
      const english = root.lang === 'en';
      if (theme === 'light') return english ? 'Switch to dark mode' : 'Cambiar a modo oscuro';
      return english ? 'Switch to light mode' : 'Cambiar a modo claro';
    }

    function syncButton() {
      const label = labelFor(root.dataset.theme);
      button.setAttribute('aria-label', label);
      button.title = label;
      button.setAttribute('aria-pressed', String(root.dataset.theme === 'light'));
    }

    button.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        root.classList.add('theme-switching');
        window.setTimeout(() => root.classList.remove('theme-switching'), 350);
      }
      root.dataset.theme = next;
      try { localStorage.setItem('portfolio-theme', next); } catch {}
      syncButton();
    });

    // Si el usuario no eligio tema, seguir al sistema.
    window.matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', event => {
      let saved = null;
      try { saved = localStorage.getItem('portfolio-theme'); } catch {}
      if (saved) return;
      root.dataset.theme = event.matches ? 'light' : 'dark';
      syncButton();
    });

    document.addEventListener('portfolio:languagechange', syncButton);
    syncButton();
  };
})();
