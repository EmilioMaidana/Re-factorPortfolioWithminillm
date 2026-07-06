/* ============================================================
   Lógica del portfolio v2: idioma automático + render por sección
   ============================================================ */

(function () {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  /* ---------- Deploy-log ---------- */
  window.renderLog = function (t) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    $('#logList').innerHTML = t.log
      .map(
        (e) => `
      <li class="log-entry" data-id="${e.id}">
        <div class="log-meta">
          <span class="log-date">${esc(e.date)}</span>
          <span class="log-status status-${e.status}">${t.ui['log.statusLabels.' + e.status]}</span>
        </div>
        <div class="log-body">
          <h3 class="log-title">${esc(e.title)}</h3>
          <p class="log-stack">${e.stack.map((s) => `<span class="stack-tag">${esc(s)}</span>`).join('')}</p>
          <p class="log-result">→ ${esc(e.result)}${
            e.link
              ? ` <a class="log-link" href="${e.link}" target="_blank" rel="noopener">${e.link.replace('https://www.', '')} ↗</a>`
              : ''
          }</p>
        </div>
      </li>`
      )
      .join('');
  };

  /* ---------- About ---------- */
  window.renderAbout = function (t) {
    $('#aboutGrid').innerHTML = `
      <div class="about-text">${t.about.map((p) => `<p>${p}</p>`).join('')}</div>
      <figure class="about-photo">
        <img src="assets/img/profile.jpg" alt="Emilio Maidana"
             onerror="this.closest('figure').style.display='none'" />
      </figure>`;
  };

  /* ---------- Contacto ---------- */
  window.renderContact = function (t) {
    const c = t.contact;
    $('#contactBlock').innerHTML = `
      <p class="contact-lead">${c.lead}</p>
      <ul class="contact-list">
        <li><span class="contact-key">email</span>
            <a href="mailto:emiliomaidana12@gmail.com">emiliomaidana12@gmail.com</a></li>
        <li><span class="contact-key">github</span>
            <a href="https://github.com/EmilioMaidana" target="_blank" rel="noopener">github.com/EmilioMaidana</a></li>
        <li><span class="contact-key">linkedin</span>
            <a href="https://www.linkedin.com/in/emilio-maidana-a01781241" target="_blank" rel="noopener">in/emilio-maidana</a></li>
        <li><span class="contact-key">cv</span>
            <a href="${c.cvDevFile}" download>${c.cvDev}</a>
            <span class="contact-sep">·</span>
            <a href="${c.cvDataFile}" download>${c.cvData}</a></li>
      </ul>`;
  };

  /* ---------- Idioma: guardado > navegador > español ---------- */
  let lang = localStorage.getItem('lang');
  if (!lang) {
    lang = (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
  }

  function render() {
    const t = CONTENT[lang];
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);

    // Textos planos
    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (t.ui[key]) el.textContent = t.ui[key];
    });

    // Textos con HTML permitido (claim del hero)
    $('.hero-claim').innerHTML = t.ui['hero.claim.html'];

    // Placeholders
    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (t.ui[key]) el.setAttribute('placeholder', t.ui[key]);
    });

    // CV del idioma activo + botón muestra el idioma destino
    $('#navCv').setAttribute('href', t.cv);
    $('[data-lang-label]').textContent = lang === 'es' ? 'EN' : 'ES';

    document.title =
      lang === 'es'
        ? 'Emilio Maidana — Full-stack & AI/Data · Founder @ MenteSalud'
        : 'Emilio Maidana — Full-stack & AI/Data · Founder @ MenteSalud';

    // Secciones dinámicas (se implementan en sus propios commits)
    if (typeof renderLog === 'function') renderLog(t);
    if (typeof renderAbout === 'function') renderAbout(t);
    if (typeof renderContact === 'function') renderContact(t);
    document.dispatchEvent(new CustomEvent('portfolio:rendered', { detail: { lang } }));
  }

  $('#langToggle').addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    render();
  });

  $('#year').textContent = new Date().getFullYear();
  render();
})();
