(() => {
  'use strict';
  const portfolio = window.Portfolio = window.Portfolio || {};

  // Los proyectos viven en data/projects.js (window.Portfolio.projects).
  // Para agregar uno, edita ese archivo; aqui solo se dibujan.
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const text = {
    es: { error: 'No se pudieron cargar los proyectos. Puedes verlos en ', reasoning: '// Por qué estas tecnologías' },
    en: { error: 'Projects could not be loaded. You can see them at ', reasoning: '// Why these technologies' }
  };

  function currentLanguage() {
    return portfolio.getLanguage?.() === 'en' ? 'en' : 'es';
  }

  function pick(value, language) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[language] ?? value.es ?? '';
  }

  function el(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content != null) element.textContent = content;
    return element;
  }

  function icon(tag) {
    if (!tag.icon && !tag.path) return null;
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', tag.color || 'currentColor');
    if (tag.icon) {
      const use = document.createElementNS(SVG_NS, 'use');
      use.setAttribute('href', '#' + tag.icon);
      svg.appendChild(use);
    } else {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', tag.path);
      svg.appendChild(path);
    }
    return svg;
  }

  // Captura del proyecto. Si hay demo, la imagen lleva a ella; si no, al primer enlace.
  function renderMedia(project, language) {
    const figure = el('figure', 'cv-project-media');
    const img = el('img');
    img.src = project.image.src;
    img.alt = pick(project.image.alt, language);
    img.width = 1200;
    img.height = 750;
    img.loading = 'lazy';
    img.decoding = 'async';

    const links = project.links || [];
    const target = links.find(link => /demo/i.test(pick(link.label, 'es'))) || links[0];
    if (!target) {
      figure.appendChild(img);
      return figure;
    }
    const anchor = el('a', 'cv-project-media-link');
    anchor.href = target.href;
    anchor.target = '_blank';
    anchor.rel = 'noopener';
    anchor.setAttribute('aria-label', pick(project.title, language) + ' — ' + pick(target.label, language));
    anchor.appendChild(img);
    figure.appendChild(anchor);
    return figure;
  }

  function renderProject(project, language) {
    const article = el('article', 'cv-project');
    article.dataset.category = (project.categories || []).join(' ');
    article.dataset.reveal = '';
    if (project.id) article.id = 'project-' + project.id;

    const meta = el('div', 'cv-project-meta');
    meta.append(
      el('span', 'cv-project-period', pick(project.period, language)),
      el('span', 'cv-project-type', pick(project.type, language))
    );
    if (project.links?.length) {
      const links = el('div', 'cv-project-links');
      project.links.forEach(link => {
        const anchor = el('a', 'cv-project-link', pick(link.label, language) + ' ↗');
        anchor.href = link.href;
        anchor.target = '_blank';
        anchor.rel = 'noopener';
        links.appendChild(anchor);
      });
      meta.appendChild(links);
    }

    const body = el('div', 'cv-project-body');
    const header = el('div', 'cv-project-header');
    header.append(
      el('h3', 'cv-project-title', pick(project.title, language)),
      el('span', 'cv-project-where', pick(project.where, language))
    );
    body.appendChild(header);

    if (project.image?.src) body.appendChild(renderMedia(project, language));

    // El texto viene de nuestro propio JSON y puede incluir <strong>.
    const description = el('p', 'cv-project-desc');
    description.innerHTML = pick(project.description, language);
    body.appendChild(description);

    if (project.reasoning) {
      const reasoning = el('div', 'cv-project-reasoning');
      const paragraph = el('p');
      paragraph.innerHTML = pick(project.reasoning, language);
      reasoning.append(el('div', 'cv-project-reasoning-label', text[language].reasoning), paragraph);
      body.appendChild(reasoning);
    }

    const tags = el('div', 'cv-project-tags');
    (project.tags || []).forEach(tag => {
      const chip = el('span', 'tag');
      const svg = icon(tag);
      if (svg) chip.appendChild(svg);
      chip.append(pick(tag.label, language));
      tags.appendChild(chip);
    });
    body.appendChild(tags);

    article.append(meta, body);
    return article;
  }

  portfolio.initProjects = function () {
    const list = document.getElementById('projectsList');
    const buttons = [...document.querySelectorAll('.filter-btn')];
    if (!list) return;

    let projects = null;
    let filter = 'all';

    function applyFilter() {
      list.querySelectorAll('.cv-project').forEach(project => {
        const categories = (project.dataset.category || '').split(/\s+/);
        project.classList.toggle('hidden', filter !== 'all' && !categories.includes(filter));
      });
    }

    function render() {
      if (!projects) return;
      const language = currentLanguage();
      const fragment = document.createDocumentFragment();
      projects.forEach(project => fragment.appendChild(renderProject(project, language)));
      // Al cambiar de idioma no repetir la animacion de entrada.
      const alreadyShown = list.querySelector('.cv-project') !== null;
      list.replaceChildren(fragment);
      if (alreadyShown) list.querySelectorAll('[data-reveal]').forEach(item => item.classList.add('is-visible'));
      applyFilter();
      document.dispatchEvent(new Event('portfolio:layoutchange'));
    }

    function showError() {
      const message = el('p', 'projects-fallback', text[currentLanguage()].error);
      const link = el('a', null, 'github.com/SaulVaz');
      link.href = 'https://github.com/SaulVaz';
      message.append(link, '.');
      list.replaceChildren(message);
    }

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        filter = button.dataset.filter;
        buttons.forEach(item => {
          const active = item === button;
          item.classList.toggle('active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        applyFilter();
        document.dispatchEvent(new Event('portfolio:layoutchange'));
      });
    });

    document.addEventListener('portfolio:languagechange', render);

    if (!Array.isArray(portfolio.projects)) {
      showError();
      return;
    }
    projects = portfolio.projects;
    render();
    // Si el navegador ya bajo a un #ancla antes de dibujar los proyectos, volver a ella.
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && window.scrollY > 0) target.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
})();
