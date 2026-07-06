# Guía de despliegue — Portfolio Emilio Maidana

El sitio es **100 % estático** (HTML + CSS + JS, sin build). Eso significa que se puede
desplegar en Vercel en menos de 2 minutos, o en tu VPS con Nginx sin instalar nada más.

> **Antes de desplegar:** colocá tu foto de presentación en `assets/img/profile.jpg`.
> Si no existe, el sitio muestra un avatar con tus iniciales (no rompe nada).

---

## Opción A — Vercel (recomendada para arrancar)

### A.1 Con GitHub (despliegue automático en cada push)

1. Creá un repositorio y subí el proyecto:

   ```bash
   cd C:\Users\Emilio\Desktop\Claudio\Portfolio
   git init
   git add .
   git commit -m "Portfolio inicial"
   git branch -M main
   git remote add origin https://github.com/EmilioMaidana/portfolio.git
   git push -u origin main
   ```

2. Entrá a [vercel.com](https://vercel.com) → **Sign up with GitHub**.
3. **Add New → Project** → importá el repo `portfolio`.
4. Framework Preset: **Other** (no hay build). Root Directory: `./`. Build Command: vacío. Output Directory: vacío.
5. **Deploy**. En ~30 segundos tenés una URL tipo `portfolio-xxxx.vercel.app`.

Cada `git push` a `main` redespliega automáticamente.

### A.2 Con Vercel CLI (sin GitHub)

```bash
npm i -g vercel
cd C:\Users\Emilio\Desktop\Claudio\Portfolio
vercel          # primera vez: te loguea y crea el proyecto
vercel --prod   # despliegue a producción
```

### A.3 Dominio propio en Vercel

1. En el dashboard del proyecto → **Settings → Domains** → escribí tu dominio (ej. `emiliomaidana.com`) → **Add**.
2. Vercel te muestra los registros DNS que tenés que cargar donde compraste el dominio
   (NIC.ar, Namecheap, GoDaddy, Cloudflare, etc.):

   | Tipo  | Nombre | Valor                  | Para              |
   |-------|--------|------------------------|-------------------|
   | A     | `@`    | `76.76.21.21`          | dominio raíz      |
   | CNAME | `www`  | `cname.vercel-dns.com` | subdominio `www`  |

3. Esperá la propagación DNS (de minutos a algunas horas). Vercel emite el
   **certificado HTTPS automáticamente** — no hay que hacer nada más.

> Con dominios `.com.ar` de NIC.ar: los registros DNS se cargan en el panel de tu
> proveedor de hosting DNS (NIC.ar delega a los nameservers que le indiques; si usás
> Cloudflare como DNS, cargá ahí la tabla de arriba con proxy **desactivado** la
> primera vez, hasta que Vercel valide).

---

## Opción B — Tu VPS con Nginx

### B.1 Subir los archivos

```bash
# Desde tu PC (PowerShell o Git Bash). Reemplazá usuario e IP:
scp -r C:\Users\Emilio\Desktop\Claudio\Portfolio usuario@TU_IP_VPS:/var/www/portfolio
```

(También podés clonar el repo de GitHub directamente en el VPS: `git clone ... /var/www/portfolio`.)

### B.2 Configurar Nginx

En el VPS:

```bash
sudo nano /etc/nginx/sites-available/portfolio
```

Contenido (reemplazá `tudominio.com`):

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name tudominio.com www.tudominio.com;

    root /var/www/portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    # Cache agresivo para assets (imágenes, CVs, css, js)
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
}
```

Activar y recargar:

```bash
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### B.3 Apuntar el dominio al VPS

En el panel DNS de tu dominio:

| Tipo | Nombre | Valor          |
|------|--------|----------------|
| A    | `@`    | IP de tu VPS   |
| A    | `www`  | IP de tu VPS   |

### B.4 HTTPS gratis con Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d tudominio.com -d www.tudominio.com
```

Certbot configura HTTPS y la renovación automática. Listo.

### B.5 Actualizar el sitio más adelante

```bash
# Opción scp: volvés a subir los archivos cambiados
scp -r C:\Users\Emilio\Desktop\Claudio\Portfolio\* usuario@TU_IP_VPS:/var/www/portfolio/

# Opción git (si clonaste el repo en el VPS):
cd /var/www/portfolio && git pull
```

No hay build ni reinicio de servicios: Nginx sirve los archivos nuevos al instante.

---

## Estructura del proyecto

```
Portfolio/
├── index.html            # Página única
├── css/styles.css        # Estilos (paleta fría, mono + sans)
├── js/i18n.js            # Todo el contenido en ES y EN
├── js/main.js            # Idioma automático + render de secciones
├── js/search.js          # Buscador semántico (coseno en el navegador)
├── js/search-index.js    # Índice de embeddings GENERADO (no editar a mano)
├── tools/
│   └── build_embeddings.py  # Regenera el índice (sentence-transformers + PCA)
├── assets/
│   ├── img/profile.jpg   # ← TU FOTO (opcional; si falta, se oculta sola)
│   └── cv/               # 4 CVs descargables (dev/data × es/en)
├── vercel.json           # Config de Vercel (headers y cache)
└── DEPLOY.md             # Esta guía
```

## Cómo editar el contenido

- **Log de proyectos, about, contacto:** todo vive en `js/i18n.js`, ordenado por
  idioma (`es` / `en`). Editás ahí y listo.
- **Colores y tipografías:** variables CSS al inicio de `css/styles.css`.
- **CVs:** reemplazá los PDFs en `assets/cv/` manteniendo los nombres.
- **Buscador:** si agregás o cambiás proyectos, actualizá también los términos en
  `tools/build_embeddings.py` y corré `python tools/build_embeddings.py` para
  regenerar `js/search-index.js` (requiere `pip install sentence-transformers
  scikit-learn`). El deploy no necesita nada de esto: el índice generado se sube
  como un archivo estático más.

## Comportamiento del sitio

- **Idioma:** se detecta el del navegador la primera vez (español → ES, resto → EN).
  El botón ES/EN de la barra lo cambia manualmente y la elección queda guardada.
- **Buscador:** matchea por significado (embeddings), no solo por texto literal —
  "móvil" encuentra el proyecto React Native aunque la palabra no aparezca.
  Escape limpia la búsqueda. Sin backend: todo corre en el navegador.
