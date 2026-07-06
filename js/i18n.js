/* ============================================================
   Contenido bilingüe (es/en) — Portfolio v2 "deploy-log"
   Secciones log/about/contact se agregan en sus commits.
   ============================================================ */

const CONTENT = {
  es: {
    ui: {
      'hero.kicker': '// portfolio · buenos aires, argentina',
      'hero.claim.html':
        'Diseño y shippeo sistemas completos de punta a punta: <strong>backend, web, mobile y AI/data</strong>.',
      'hero.founderTag': 'founder & lead developer',
      'hero.founderRest': 'de MenteSalud — SaaS de salud mental para Argentina y Latinoamérica',
      'search.label': 'Buscar proyectos por skill o keyword',
      'search.placeholder': 'buscar por skill, stack o dominio — ej: react native, clustering, pagos',
      'sections.log': 'deploy-log',
      'sections.about': 'about',
      'sections.contact': 'contacto',
      'footer.note': 'hecho a mano — sin frameworks, sin backend',
      'log.statusLabels.prod': 'producción',
      'log.statusLabels.beta': 'beta',
      'log.statusLabels.active': 'activo',
      'log.statusLabels.uni': 'académico',
      'log.statusLabels.data': 'data',
    },
    cv: 'assets/cv/cv_developer_es.pdf',
    log: [
      {
        id: 'automatizacion-postulaciones',
        date: '2026-06 → hoy',
        title: 'Automatización de postulaciones laborales',
        status: 'active',
        stack: ['fastapi', 'postgresql + pgvector', 'ollama', 'react + vite'],
        result:
          'Pipeline local de búsqueda laboral: scraping de ofertas, matching semántico por embeddings contra mi perfil y CVs segmentados por puesto. 100% self-hosted.',
      },
      {
        id: 'segmentacion-ecommerce',
        date: '2026-06',
        title: 'Segmentación de clientes e-commerce',
        status: 'data',
        stack: ['python', 'pandas', 'scikit-learn', 'pca', 'k-means'],
        result:
          'Clustering de clientes con K-Means sobre reducción dimensional PCA: segmentos de compra accionables para estrategia comercial.',
      },
      {
        id: 'donatrack',
        date: '2026-04 → hoy',
        title: 'DonaTrack — gestión de donaciones',
        status: 'uni',
        stack: ['java', 'spring boot', 'microservicios', 'docker', 'render'],
        result:
          'Plataforma en microservicios (donaciones, incentivos, notificaciones) con contenedores Docker, deploy en Render e importación masiva de donantes (20k+ registros CSV).',
      },
      {
        id: 'mentesalud',
        date: '2026-03 → hoy',
        title: 'MenteSalud — founder & lead developer',
        status: 'beta',
        stack: ['spring boot (java 21)', 'angular 20', 'expo / react native', 'postgresql'],
        result:
          'SaaS de salud mental para LatAm: triage con IA, turnos, video-sesiones, pagos P2P e historia clínica cifrada (AES). 37 entidades, 28 controladores. v2 desde cero; orígenes 2025.',
      },
      {
        id: 'sweet-medical',
        date: '2025',
        title: 'Sweet Medical — gestión clínica',
        status: 'uni',
        stack: ['node / express', 'mongodb', 'next.js'],
        result: 'Sistema de turnos y pacientes: API REST en Express + MongoDB y frontend en Next.js.',
      },
      {
        id: 'fletea',
        date: '2025',
        title: 'Fletea — plataforma de fletes',
        status: 'prod',
        stack: ['java 17', 'spring boot', 'angular 17', 'docker + nginx', 'mercado pago'],
        result:
          'Cotización y reserva online con pagos reales: motor de precios sobre Google Distance Matrix y checkout Mercado Pago con webhooks.',
        link: 'https://www.fletea.com.ar',
      },
    ],
    about: [
      'Soy Emilio, estudiante de <strong>Ingeniería en Sistemas de Información</strong> (UTN FRBA) y <strong>founder & lead developer de MenteSalud</strong>, donde diseño y construyo el producto completo: API en Spring Boot, web en Angular, app mobile en Expo y el triage con IA.',
      'Antes shippeé <strong>Fletea</strong> —plataforma de fletes con pagos reales, en producción— y sistemas de datos: clustering de clientes con scikit-learn, pipelines de embeddings con pgvector y modelos corriendo localmente con Ollama. Me muevo con la misma soltura en un controller de Spring que en un notebook de análisis.',
      'Además coordino el área de sistemas de la Agencia de Habilidades para el Futuro (Ministerio de Educación, GCBA). Lo que me define no es un stack puntual: es el <strong>ciclo completo</strong> — modelar el dominio, construir, desplegar, medir e iterar.',
    ],
    contact: {
      lead: '¿Buscás a alguien que shippee sistemas completos — o querés hablar de MenteSalud?',
      cvDev: 'CV full-stack (PDF)',
      cvData: 'CV data (PDF)',
      cvDevFile: 'assets/cv/cv_developer_es.pdf',
      cvDataFile: 'assets/cv/cv_data_es.pdf',
    },
  },

  en: {
    ui: {
      'hero.kicker': '// portfolio · buenos aires, argentina',
      'hero.claim.html':
        'I design and ship complete systems end to end: <strong>backend, web, mobile, and AI/data</strong>.',
      'hero.founderTag': 'founder & lead developer',
      'hero.founderRest': 'of MenteSalud — a mental health SaaS for Argentina and Latin America',
      'search.label': 'Search projects by skill or keyword',
      'search.placeholder': 'search by skill, stack or domain — e.g. react native, clustering, payments',
      'sections.log': 'deploy-log',
      'sections.about': 'about',
      'sections.contact': 'contact',
      'footer.note': 'handmade — no frameworks, no backend',
      'log.statusLabels.prod': 'production',
      'log.statusLabels.beta': 'beta',
      'log.statusLabels.active': 'active',
      'log.statusLabels.uni': 'academic',
      'log.statusLabels.data': 'data',
    },
    cv: 'assets/cv/cv_developer_en.pdf',
    log: [
      {
        id: 'automatizacion-postulaciones',
        date: '2026-06 → now',
        title: 'Job application automation system',
        status: 'active',
        stack: ['fastapi', 'postgresql + pgvector', 'ollama', 'react + vite'],
        result:
          'Local job-hunting pipeline: posting scraping, embedding-based semantic matching against my profile, and per-role segmented CVs. 100% self-hosted.',
      },
      {
        id: 'segmentacion-ecommerce',
        date: '2026-06',
        title: 'E-commerce customer segmentation',
        status: 'data',
        stack: ['python', 'pandas', 'scikit-learn', 'pca', 'k-means'],
        result:
          'Customer clustering with K-Means over PCA dimensionality reduction: actionable purchase segments for commercial strategy.',
      },
      {
        id: 'donatrack',
        date: '2026-04 → now',
        title: 'DonaTrack — donations management',
        status: 'uni',
        stack: ['java', 'spring boot', 'microservices', 'docker', 'render'],
        result:
          'Microservices platform (donations, incentives, notifications) with Docker containers, deployed on Render, plus bulk donor import (20k+ CSV records).',
      },
      {
        id: 'mentesalud',
        date: '2026-03 → now',
        title: 'MenteSalud — founder & lead developer',
        status: 'beta',
        stack: ['spring boot (java 21)', 'angular 20', 'expo / react native', 'postgresql'],
        result:
          'Mental health SaaS for LatAm: AI triage, scheduling, video sessions, P2P payments, and AES-encrypted health records. 37 entities, 28 controllers. v2 from scratch; origins in 2025.',
      },
      {
        id: 'sweet-medical',
        date: '2025',
        title: 'Sweet Medical — clinic management',
        status: 'uni',
        stack: ['node / express', 'mongodb', 'next.js'],
        result: 'Appointments and patient management: Express + MongoDB REST API with a Next.js frontend.',
      },
      {
        id: 'fletea',
        date: '2025',
        title: 'Fletea — freight platform',
        status: 'prod',
        stack: ['java 17', 'spring boot', 'angular 17', 'docker + nginx', 'mercado pago'],
        result:
          'Online quoting and booking with real payments: pricing engine over Google Distance Matrix and Mercado Pago checkout with webhooks.',
        link: 'https://www.fletea.com.ar',
      },
    ],
    about: [
      "I'm Emilio, an <strong>Information Systems Engineering</strong> student (UTN FRBA) and <strong>founder & lead developer of MenteSalud</strong>, where I design and build the whole product: Spring Boot API, Angular web, Expo mobile app, and the AI triage.",
      'Before that I shipped <strong>Fletea</strong> — a freight platform with real payments, in production — and data systems: customer clustering with scikit-learn, embedding pipelines with pgvector, and models running locally with Ollama. I move just as comfortably in a Spring controller as in an analysis notebook.',
      "I also coordinate the systems area at the Agency for Future Skills (Ministry of Education, Buenos Aires). What defines me isn't one particular stack: it's the <strong>full cycle</strong> — model the domain, build, deploy, measure, iterate.",
    ],
    contact: {
      lead: 'Looking for someone who ships complete systems — or want to talk about MenteSalud?',
      cvDev: 'Full-stack CV (PDF)',
      cvData: 'Data CV (PDF)',
      cvDevFile: 'assets/cv/cv_developer_en.pdf',
      cvDataFile: 'assets/cv/cv_data_en.pdf',
    },
  },
};
