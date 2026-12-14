(() => {
  'use strict';
  const portfolio = window.Portfolio = window.Portfolio || {};

  // Animacion de entrada propia (reemplaza a AOS): sin dependencias externas.
  portfolio.initReveal = function () {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return;

    root.classList.add('reveal-ready');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const delay = parseInt(element.dataset.revealDelay || '0', 10);
        if (delay) element.style.transitionDelay = delay + 'ms';
        element.classList.add('is-visible');
        observer.unobserve(element);
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });

    function observe(scope) {
      scope.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(element => observer.observe(element));
    }

    observe(document);
    // Los proyectos se dibujan despues de cargar su JSON.
    document.addEventListener('portfolio:layoutchange', () => observe(document));
  };
})();
