/* ============================================================
   Buscador semántico client-side.
   Embeddings precalculados (tools/build_embeddings.py) + similaridad
   coseno en el navegador. Sin backend, sin descarga de modelo.
   ============================================================ */

(function () {
  const input = document.getElementById('searchInput');
  const hint = document.getElementById('searchHint');
  if (!input || typeof SEARCH_INDEX === 'undefined') return;

  const VOCAB = SEARCH_INDEX.vocab;
  const PROJECTS = SEARCH_INDEX.projects;
  const VOCAB_KEYS = Object.keys(VOCAB);

  /* misma normalización que el script de build: minúsculas, sin acentos */
  function normalize(s) {
    return s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function dot(a, b) {
    let s = 0;
    for (let i = 0; i < a.length; i++) s += a[i] * b[i];
    return s;
  }

  /* vector de consulta: frase exacta > bigramas > tokens (exactos o difusos) */
  function queryVector(q) {
    if (VOCAB[q]) return { vec: VOCAB[q], strength: 1 };

    const tokens = q.split(' ').filter((t) => t.length >= 2);
    const found = [];

    for (let i = 0; i < tokens.length - 1; i++) {
      const bigram = tokens[i] + ' ' + tokens[i + 1];
      if (VOCAB[bigram]) found.push({ vec: VOCAB[bigram], w: 1 });
    }
    for (const tok of tokens) {
      if (VOCAB[tok]) {
        found.push({ vec: VOCAB[tok], w: 1 });
      } else if (tok.length >= 3) {
        const key = VOCAB_KEYS.find((k) => k.includes(tok) || tok.includes(k));
        if (key) found.push({ vec: VOCAB[key], w: 0.7 });
      }
    }
    if (!found.length) return null;

    const dims = found[0].vec.length;
    const mean = new Array(dims).fill(0);
    for (const f of found) for (let i = 0; i < dims; i++) mean[i] += f.vec[i] * f.w;
    const norm = Math.sqrt(dot(mean, mean)) || 1;
    return { vec: mean.map((x) => x / norm), strength: found.length / tokens.length };
  }

  /* texto visible de cada entrada (idioma activo) para bonus por coincidencia literal */
  function haystacks() {
    const lang = document.documentElement.lang || 'es';
    const map = {};
    for (const e of CONTENT[lang].log) {
      map[e.id] = normalize(e.title + ' ' + e.stack.join(' ') + ' ' + e.result);
    }
    return map;
  }

  function search(qRaw) {
    const q = normalize(qRaw);
    const entries = document.querySelectorAll('.log-entry');
    const lang = document.documentElement.lang || 'es';

    if (q.length < 2) {
      entries.forEach((el) => el.removeAttribute('data-dim'));
      hint.textContent = '';
      return;
    }

    const qv = queryVector(q);
    const hay = haystacks();
    const tokens = q.split(' ').filter((t) => t.length >= 3);
    const scores = {};

    for (const id of Object.keys(PROJECTS)) {
      let score = qv ? dot(qv.vec, PROJECTS[id]) : 0;
      if (q.length >= 3 && hay[id].includes(q)) score += 0.4;
      else score += Math.min(0.3, tokens.filter((t) => hay[id].includes(t)).length * 0.15);
      scores[id] = score;
    }

    const best = Math.max(...Object.values(scores));
    const threshold = Math.max(0.12, best * 0.55);
    const matchIds = new Set(
      Object.keys(scores).filter((id) => scores[id] >= threshold && best >= 0.12)
    );

    entries.forEach((el) => {
      el.toggleAttribute('data-dim', !matchIds.has(el.dataset.id));
    });

    if (matchIds.size) {
      hint.innerHTML =
        lang === 'es'
          ? `&gt; <span class="hit-count">${matchIds.size}</span> sistema${matchIds.size > 1 ? 's' : ''} matchea${matchIds.size > 1 ? 'n' : ''} tu búsqueda`
          : `&gt; <span class="hit-count">${matchIds.size}</span> system${matchIds.size > 1 ? 's' : ''} match${matchIds.size > 1 ? '' : 'es'} your search`;
    } else {
      hint.textContent =
        lang === 'es'
          ? '> sin coincidencias — probá con otro término (ej: mobile, clustering, pagos)'
          : '> no matches — try another term (e.g. mobile, clustering, payments)';
    }
  }

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => search(input.value), 120);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      input.value = '';
      search('');
    }
  });

  /* al cambiar idioma se regenera el log: re-aplicar la búsqueda activa */
  document.addEventListener('portfolio:rendered', () => {
    if (input.value) search(input.value);
  });
})();
