(() => {
  'use strict';
  const portfolio = window.Portfolio = window.Portfolio || {};

  const CONTACT_EMAIL = 'saulvazquez2008@gmail.com';

  const messages = {
    es: {
      missing: 'Completa tu nombre, un correo válido y el mensaje.',
      sending: 'Enviando…',
      sent: '¡Gracias! Tu mensaje llegó. Te respondo pronto.',
      failed: 'No se pudo enviar. Escríbeme directo a ' + CONTACT_EMAIL + '.',
      mailto: 'Se abrió tu app de correo con el mensaje listo. Si no se abrió, escríbeme a ' + CONTACT_EMAIL + '.',
      subject: 'Contacto desde el portafolio'
    },
    en: {
      missing: 'Please fill in your name, a valid email and a message.',
      sending: 'Sending…',
      sent: 'Thanks! Your message arrived. I will get back to you soon.',
      failed: 'It could not be sent. Email me directly at ' + CONTACT_EMAIL + '.',
      mailto: 'Your email app opened with the message ready. If it did not, email me at ' + CONTACT_EMAIL + '.',
      subject: 'Contact from portfolio'
    }
  };

  // Si data-endpoint tiene una URL (por ejemplo Formspree), el formulario envia ahi.
  // Si esta vacio, arma el correo en la app de correo del visitante.
  portfolio.initContact = function () {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('contactStatus');
    if (!form || !status) return;
    const submit = form.querySelector('.form-submit');

    const text = key => messages[portfolio.getLanguage?.() === 'en' ? 'en' : 'es'][key];

    function show(key, kind) {
      status.textContent = text(key);
      status.dataset.kind = kind;
    }

    document.addEventListener('portfolio:languagechange', () => {
      status.textContent = '';
      delete status.dataset.kind;
    });

    form.addEventListener('submit', async event => {
      event.preventDefault();
      const data = new FormData(form);
      if (data.get('_gotcha')) return;

      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();
      const emailField = form.elements.email;
      if (!name || !message || !email || !emailField.checkValidity()) {
        show('missing', 'error');
        const fields = [form.elements.name, emailField, form.elements.message];
        fields.find(field => !field.value.trim() || !field.checkValidity())?.focus();
        return;
      }

      const endpoint = form.dataset.endpoint;
      if (!endpoint) {
        const body = message + '\n\n— ' + name + ' (' + email + ')';
        window.location.href = 'mailto:' + CONTACT_EMAIL +
          '?subject=' + encodeURIComponent(text('subject') + ': ' + name) +
          '&body=' + encodeURIComponent(body);
        show('mailto', 'info');
        return;
      }

      submit.disabled = true;
      show('sending', 'info');
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        form.reset();
        show('sent', 'success');
      } catch {
        show('failed', 'error');
      } finally {
        submit.disabled = false;
      }
    });
  };
})();
