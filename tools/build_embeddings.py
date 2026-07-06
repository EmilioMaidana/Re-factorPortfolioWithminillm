# -*- coding: utf-8 -*-
"""
Genera js/search-index.js: embeddings reales de proyectos + vocabulario,
reducidos con PCA a 64 dimensiones y normalizados (coseno = producto punto).

Uso:
    python tools/build_embeddings.py

Requiere sentence-transformers y scikit-learn. Modelo: intfloat/multilingual-e5-large
(multilingüe ES/EN, se usa desde la caché local de HuggingFace).
"""
import json
import os
import re
import unicodedata
from pathlib import Path

os.environ.setdefault("HF_HUB_OFFLINE", "1")  # usar caché local, sin red

import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.decomposition import PCA

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "js" / "search-index.js"
DIMS = 64
MODEL = "intfloat/multilingual-e5-large"

# ------------------------------------------------------------------
# Términos salientes por proyecto (ES+EN). El vector del proyecto es
# el promedio normalizado de los embeddings de sus términos: la
# comparación término↔término conserva señal que un documento largo
# diluye. El id debe coincidir con js/i18n.js.
# ------------------------------------------------------------------
PROJECTS = {
    "mentesalud": [
        "salud mental", "mental health", "telemedicina", "saas", "marketplace",
        "triage con inteligencia artificial", "ai triage", "turnos",
        "appointments", "videollamada", "video call", "pagos p2p",
        "historia clínica", "health records", "cifrado aes", "encryption",
        "spring boot", "java", "angular", "expo", "react native", "mobile",
        "app móvil", "postgresql", "jwt", "startup", "founder", "psicología",
        "pacientes",
    ],
    "automatizacion-postulaciones": [
        "automatización", "automation", "postulaciones", "job applications",
        "búsqueda de trabajo", "job hunting", "scraping", "web scraping",
        "matching semántico", "semantic search", "embeddings", "pgvector",
        "vector database", "postgresql", "fastapi", "python", "ollama", "llm",
        "modelos locales", "self-hosted", "react", "vite", "nlp", "cv",
        "currículum", "resume",
    ],
    "segmentacion-ecommerce": [
        "segmentación", "segmentation", "clustering", "k-means", "pca",
        "reducción dimensional", "dimensionality reduction", "python",
        "pandas", "numpy", "scikit-learn", "machine learning",
        "aprendizaje automático", "data science", "ciencia de datos",
        "análisis de datos", "data analysis", "minería de datos",
        "data mining", "estadística", "statistics", "e-commerce", "clientes",
        "customers", "marketing",
    ],
    "donatrack": [
        "donaciones", "donations", "ong", "nonprofit", "microservicios",
        "microservices", "java", "spring boot", "docker", "contenedores",
        "render", "deploy", "notificaciones", "notifications", "incentivos",
        "donantes", "importación masiva", "bulk import", "csv",
        "arquitectura distribuida",
    ],
    "sweet-medical": [
        "gestión clínica", "clinic management", "turnos", "appointments",
        "pacientes", "patients", "salud", "health", "node", "express",
        "mongodb", "nosql", "next.js", "react", "javascript", "api rest",
        "historia clínica", "consultorios",
    ],
    "fletea": [
        "fletes", "mudanzas", "freight", "moving", "logística", "logistics",
        "envíos", "shipping", "transporte", "cotización", "quoting",
        "reserva", "booking", "pagos", "payments", "mercado pago", "checkout",
        "webhooks", "motor de precios", "pricing engine", "google maps",
        "distance matrix", "geolocalización", "java", "spring boot", "angular",
        "docker", "nginx", "postgresql", "producción",
    ],
}

# ------------------------------------------------------------------
# Vocabulario curado ES+EN. El navegador matchea tokens de la query
# contra estos términos y usa sus vectores como consulta.
# ------------------------------------------------------------------
VOCAB = [
    # lenguajes / languages
    "java", "python", "typescript", "javascript", "sql", "html", "css",
    # backend
    "spring boot", "spring", "hibernate", "jpa", "api rest", "rest api",
    "fastapi", "node", "express", "backend", "microservicios", "microservices",
    "maven", "flyway", "migraciones", "migrations",
    # frontend / mobile
    "angular", "react", "react native", "expo", "next.js", "vite", "tailwind",
    "frontend", "mobile", "móvil", "app móvil", "mobile app", "ios", "android",
    "rxjs", "signals", "ssr", "spa", "web",
    # datos / data
    "postgresql", "mongodb", "base de datos", "database", "nosql",
    "modelado de datos", "data modeling", "pgvector", "vector database",
    "pandas", "numpy", "scikit-learn", "machine learning",
    "aprendizaje automático", "ml", "ia", "ai", "inteligencia artificial",
    "artificial intelligence", "deep learning", "nlp",
    "procesamiento de lenguaje natural", "natural language processing",
    "embeddings", "llm", "ollama", "modelos locales", "local models",
    "clustering", "k-means", "kmeans", "pca", "segmentación", "segmentation",
    "regresión", "regression", "estadística", "statistics",
    "análisis de datos", "data analysis", "data science", "ciencia de datos",
    "minería de datos", "data mining", "etl", "visualización", "visualization",
    "excel", "matplotlib", "seaborn", "csv",
    # infraestructura / infra
    "docker", "nginx", "git", "deploy", "despliegue", "devops", "ci/cd",
    "render", "vps", "cloud", "linux", "self-hosted", "contenedores",
    "containers",
    # seguridad / security
    "jwt", "autenticación", "authentication", "auth", "seguridad", "security",
    "cifrado", "encryption", "aes", "control de acceso", "access control",
    # integraciones / integrations
    "pagos", "payments", "mercado pago", "checkout", "webhooks",
    "pagos p2p", "google maps", "distance matrix", "geolocalización",
    "geolocation", "api", "integración", "integration", "testing", "junit",
    "scraping", "web scraping", "automatización", "automation",
    # dominios / domains
    "salud", "health", "salud mental", "mental health", "healthtech",
    "telemedicina", "telemedicine", "turnos", "appointments", "agenda",
    "scheduling", "videollamada", "video call", "historia clínica",
    "health records", "pacientes", "patients", "psicología", "psychology",
    "fletes", "mudanzas", "freight", "moving", "logística", "logistics",
    "envíos", "shipping", "transporte", "transport",
    "donaciones", "donations", "ong", "nonprofit", "notificaciones",
    "notifications", "e-commerce", "ecommerce", "clientes", "customers",
    "marketplace", "saas", "startup", "founder", "fundador", "producto",
    "product", "b2c", "cotización", "quoting", "reserva", "booking",
    "búsqueda de trabajo", "job hunting", "postulaciones", "job applications",
    "cv", "currículum", "resume", "empleo", "jobs",
    # roles / conceptos
    "full-stack", "fullstack", "end to end", "punta a punta", "arquitectura",
    "architecture", "diseño de sistemas", "system design", "algoritmos",
    "algorithms", "estructuras de datos", "data structures", "scrum", "kanban",
    "agile", "metodologías ágiles",
]


def normalize_term(term: str) -> str:
    """lowercase + sin acentos, igual que la normalización del navegador."""
    t = unicodedata.normalize("NFD", term.lower().strip())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"\s+", " ", t)


def main() -> None:
    print(f"Cargando modelo {MODEL} (caché local)...")
    model = SentenceTransformer(MODEL)

    proj_ids = list(PROJECTS.keys())
    # término -> vector, embebido una sola vez (vocabulario ∪ términos de proyectos)
    all_terms = sorted(
        {normalize_term(v) for v in VOCAB}
        | {normalize_term(t) for terms in PROJECTS.values() for t in terms}
    )
    vocab_norm = sorted({normalize_term(v) for v in VOCAB})

    print(f"Generando embeddings: {len(all_terms)} términos únicos...")
    term_embs = model.encode(
        ["query: " + t for t in all_terms], normalize_embeddings=True, show_progress_bar=True
    )
    term_vec = dict(zip(all_terms, term_embs))

    # vector de proyecto = promedio normalizado de sus términos
    proj_vecs = []
    for p in proj_ids:
        m = np.mean([term_vec[normalize_term(t)] for t in PROJECTS[p]], axis=0)
        proj_vecs.append(m / np.linalg.norm(m))
    proj_vecs = np.vstack(proj_vecs)

    all_vecs = np.vstack([proj_vecs, term_embs])
    print(f"PCA {all_vecs.shape[1]} -> {DIMS} dims...")
    pca = PCA(n_components=DIMS, random_state=42)
    reduced = pca.fit_transform(all_vecs)
    reduced = reduced / np.linalg.norm(reduced, axis=1, keepdims=True)
    print(f"Varianza explicada: {pca.explained_variance_ratio_.sum():.1%}")

    n = len(proj_ids)
    index = {
        "model": MODEL,
        "dims": DIMS,
        "projects": {p: [round(float(x), 4) for x in reduced[i]] for i, p in enumerate(proj_ids)},
        "vocab": {
            v: [round(float(x), 4) for x in reduced[n + all_terms.index(v)]]
            for v in all_terms  # todo término conocido sirve como entrada de búsqueda
        },
    }

    OUT.write_text(
        "/* Generado por tools/build_embeddings.py — no editar a mano */\n"
        "const SEARCH_INDEX = " + json.dumps(index, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )
    print(f"OK -> {OUT} ({OUT.stat().st_size // 1024} KB)")

    # Sanity check: scores de queries de ejemplo contra proyectos
    pv = reduced[:n]
    for q in ["react native", "clustering", "pagos", "mental health", "scraping"]:
        qn = normalize_term(q)
        if qn in all_terms:
            qv = reduced[n + all_terms.index(qn)]
            scores = pv @ qv
            best = sorted(zip(proj_ids, scores), key=lambda x: -x[1])[:3]
            print(f"  '{q}': " + ", ".join(f"{p}={s:.2f}" for p, s in best))


if __name__ == "__main__":
    main()
