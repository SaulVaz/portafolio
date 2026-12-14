(() => {
  'use strict';
  const portfolio = window.Portfolio = window.Portfolio || {};
  portfolio.initScroll = function () {
    const sections = [...document.querySelectorAll('section[id]')];
    const links = [...document.querySelectorAll('.nav-links a')];
    const progress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    let pending = false;
    // Medidas cacheadas: leerlas en cada scroll fuerza recalculos de layout.
    let sectionTops = [];
    let maxScroll = 0;
    let measured = false;
    function measure() {
      const top = window.scrollY;
      sectionTops = sections.map(section => ({ id: section.id, top: section.getBoundingClientRect().top + top }));
      maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      measured = true;
    }
    function update() {
      pending = false;
      if (!measured) measure();
      const top = window.scrollY;
      const height = maxScroll;
      if (progress) progress.style.width = (height > 0 ? Math.min(100, Math.max(0, top / height * 100)) : 0) + '%';
      backToTop?.classList.toggle('visible', top > 600);
      let current = '';
      sectionTops.forEach(section => {
        if (top >= section.top - 200) current = section.id;
      });
      links.forEach(link => {
        const active = link.getAttribute('href') === '#' + current;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    function scheduleUpdate() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(update);
    }
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    function remeasure() {
      measured = false;
      scheduleUpdate();
    }
    window.addEventListener('resize', remeasure);
    window.addEventListener('load', remeasure);
    document.addEventListener('portfolio:layoutchange', remeasure);
    if ('ResizeObserver' in window) new ResizeObserver(remeasure).observe(document.body);
    backToTop?.addEventListener('click', () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
    scheduleUpdate();
  };
})();
