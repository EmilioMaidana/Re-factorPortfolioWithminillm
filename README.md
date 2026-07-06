# Emilio Maidana — Portfolio

Portfolio personal bilingüe (ES/EN) estilo **deploy-log**: un log cronológico de
sistemas shippeados, con buscador semántico client-side como elemento de firma.

- Sitio 100 % estático: HTML + CSS + JS vanilla, sin build ni dependencias en runtime.
- Idioma detectado automáticamente según el navegador, con toggle manual ES/EN.
- **Buscador semántico sin backend**: embeddings reales precalculados en build time
  (`intfloat/multilingual-e5-large`), reducidos con PCA a 64 dimensiones, y
  similaridad coseno corrida en el navegador (~113 KB de índice).

## Ver localmente

```bash
python -m http.server 4173
# → http://localhost:4173
```

## Regenerar el índice de búsqueda

Solo hace falta si cambiás proyectos o vocabulario en `tools/build_embeddings.py`:

```bash
pip install sentence-transformers scikit-learn   # una sola vez
python tools/build_embeddings.py                 # regenera js/search-index.js
```

## Editar contenido

Todo el contenido (log de proyectos, about, contacto, en ES y EN) vive en
[js/i18n.js](js/i18n.js). Los colores y tipografías, en [css/styles.css](css/styles.css)
(variables al inicio del archivo).

## Desplegar

Ver [DEPLOY.md](DEPLOY.md): guía completa para Vercel y VPS (Nginx + HTTPS + dominio propio).
