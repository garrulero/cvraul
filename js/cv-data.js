/**
 * ============================================================================
 *  CV-DATA.JS — Datos reales del currículum de Raúl Rojo Valle
 * ============================================================================
 *  Edita únicamente este archivo para actualizar toda la web y el CV PDF.
 * ============================================================================
 */

export const CV_DATA = {
  // ── 00 · IDENTIDAD Y CONTACTO ─────────────────────────────────────────────
  meta: {
    pageTitle: "Raúl Rojo Valle — Data Scientist & Analista BI | Currículum Web",
    description:
      "Currículum interactivo de Raúl Rojo Valle, Data Scientist & Analista BI especializado en IA Aplicada, SQL Server, Power BI, Python, YOLOv8 y automatización con n8n y LLMs.",
    brandLeft: "RAÚL",
    brandRight: "ROJO",
    fullName: "Raúl Rojo Valle",
    roleShort: "Data Scientist & Analista BI",
    roleTitle: "Data Scientist & Analista BI | IA Aplicada, SQL Server, Power BI y Automatización (Python, n8n)",
    location: "Llodio, País Vasco (Presencial / Remoto España)",
    availability: "Disponibilidad inmediata",
    email: "raulrojovalle@gmail.com",
    phone: "+34 625 707 022",
    linkedin: "https://linkedin.com/in/raul-rojo-valle",
    github: "https://github.com/garrulero",
    photo: "assets/raul-rojo-cutout.png",
    pdfUrl: "assets/CV-Raul-Rojo-Valle.pdf",
    pdfFilename: "CV-Raul-Rojo-Valle.pdf",
    languages: "Castellano (Nativo) · Inglés (B1 – HEOI) · Euskera (B1 – HABE)",
    extraInfo: "Certificado de discapacidad (67% – cumplimiento LGD) · Carné B y vehículo propio · Disponibilidad inmediata",
  },

  // ── 00 · HERO ─────────────────────────────────────────────────────────────
  hero: {
    lead:
      "Especialista en Ciencia de Datos, Business Intelligence e IA con +5 años explotando y administrando SQL Server en entornos industriales (ERP y SGA) para más de 450 empresas. Transformo datos operativos en cuadros de mando (Power BI), modelos de ML y Visión Computacional (Python, YOLOv8) y procesos automatizados con agentes IA (n8n, LLMs).",
    kpis: [
      { value: "450+", label: "Empresas SQL Server (ERP y SGA)" },
      { value: "97,2%", label: "Precisión en Visión YOLOv8" },
      { value: "~8 h/sem", label: "Ahorradas automatizando BI" },
    ],
    cubeTags: [
      { tag: "PYTHON · SCIKIT-LEARN", sub: "Pandas, NumPy, ML y Deep Learning" },
      { tag: "YOLOV8 · OPENCV", sub: "97.2% precisión en control de calidad" },
      { tag: "SQL SERVER · ETL", sub: "+5 años en 450+ empresas ERP y SGA" },
      { tag: "POWER BI · DAX", sub: "Modelado analítico y cuadros de mando" },
      { tag: "N8N · AGENTES IA", sub: "Orquestación multi-agente y flujos" },
      { tag: "LLMS · RAG · AGENTS", sub: "Function Calling y automatización con IA" },
      { tag: "FLOWISE · LANGCHAIN", sub: "Pipelines generativos y APIs REST" },
      { tag: "LINUX · WINDOWS SERVER", sub: "Despliegue on-premise seguro con 2FA/MFA" },
    ],
  },

  // ── 01 · EXPERIENCIA PROFESIONAL ──────────────────────────────────────────
  experience: [
    {
      period: "Ene. 2026 — Dic. 2026",
      company: "Consultoría Independiente (Freelance)",
      location: "Remoto / País Vasco",
      metric: "0€ licencias · Open Source + 2FA",
      role: "Consultor de Automatización, IA e Infraestructura IT",
      bullets: [
        "Análisis directo de cuellos de botella con PYMEs, automatización de flujos y despliegue de soluciones <strong>Open Source</strong> en servidores locales, eliminando costes de licencias.",
        "Optimización de hardware on-premise y publicación segura en internet con autenticación en dos pasos (<strong>2FA/MFA</strong>).",
      ],
      tags: ["n8n", "LLMs", "Open Source", "Linux / Windows Server", "2FA / MFA"],
    },
    {
      period: "Feb. 2024 — Dic. 2024",
      company: "RDT Ingenieros (SINPEL)",
      location: "Durango, País Vasco",
      metric: "150 empresas · -8 h/semana",
      role: "Especialista en BBDD SQL Server y Sistemas SGA",
      bullets: [
        "Explotación de <strong>SQL Server</strong> y diseño de consultas complejas e informes operativos de stock y logística para <strong>150 empresas industriales</strong>, ahorrando hasta <strong>8 horas semanales</strong> de gestión manual.",
        "Administración de bases de datos (integridad del dato, copias de seguridad y permisos) y resolución autónoma de incidencias críticas en producción.",
      ],
      tags: ["SQL Server", "SGA", "Logística & Stock", "Administración BBDD"],
    },
    {
      period: "Sept. 2018 — Oct. 2022",
      company: "CEINOR",
      location: "Torrelavega",
      metric: "300 empresas · ~8 h/semana",
      role: "Especialista en BBDD SQL Server y Software ERP",
      bullets: [
        "Automatización de la extracción de métricas de ventas, contabilidad, producción y stock mediante <strong>SQL Server</strong> para <strong>300 empresas</strong>, reduciendo <strong>~8 horas semanales</strong> de reportes manuales en Excel.",
        "Diagnóstico de anomalías en base de datos, testeo (<strong>QA</strong>) de actualizaciones junto al equipo de desarrollo y soporte de entornos cliente-servidor.",
      ],
      tags: ["SQL Server", "Software ERP", "QA & Anomalías", "Reporting BI"],
    },
  ],

  // ── 02 · PROYECTOS DESTACADOS ─────────────────────────────────────────────
  projects: [
    {
      num: "01",
      mode: "node",
      label: "Control de Calidad Industrial (YOLOv8)",
      summary:
        "Sistema end-to-end para detección en tiempo real de piezas defectuosas en planta alcanzando 97.2% de Precisión, 94.7% Recall, 95.9% F1-Score y 92.1% mAP@50, con Data Augmentation (Mosaic) y pipeline de inferencia listo para producción.",
      metrics: "97.2% Prec. · 95.9% F1 · 92.1% mAP@50",
      stack: ["Python", "YOLOv8", "OpenCV", "Mosaic Augmentation"],
      linkLabel: "Ver repositorio en GitHub ↗",
      linkHref: "https://github.com/garrulero",
      external: true,
    },
    {
      num: "02",
      mode: "edge",
      label: "Plataforma Multi-Agente de Centralización de Datos",
      summary:
        "Diseño de arquitectura multi-agente con IA (Proyecto Real · The Bridge 2026) para una empresa de gestión de eventos, centralizando el control operativo de datos y eliminando procesos manuales en hojas de cálculo.",
      metrics: "Proyecto Real · The Bridge 2026",
      stack: ["n8n", "Agentes IA", "Pipelines", "Automatización"],
      linkLabel: "Consultar detalles →",
      linkHref: "#contacto",
      external: false,
    },
    {
      num: "03",
      mode: "source",
      label: "Explotación SQL Server & BI Industrial (ERP / SGA)",
      summary:
        "Automatización de extracción de métricas de ventas, contabilidad, producción, stock y logística en entornos industriales para más de 450 empresas (CEINOR y RDT Ingenieros), reduciendo ~8 h/semana de trabajo manual.",
      metrics: "450+ empresas · ~8 h/sem ahorradas",
      stack: ["SQL Server", "Power BI (DAX)", "Procesos ETL", "ERP / SGA"],
      linkLabel: "Ver experiencia →",
      linkHref: "#experiencia",
      external: false,
    },
  ],

  // ── 03 · STACK TECNOLÓGICO ────────────────────────────────────────────────
  stack: [
    {
      num: "01",
      title: "Ciencia de Datos & IA",
      items: [
        "Python (Pandas, NumPy, Scikit-learn)",
        "Machine Learning",
        "Deep Learning",
        "Visión Computacional (YOLOv8, OpenCV)",
        "LLMs & RAG",
        "Function Calling",
      ],
    },
    {
      num: "02",
      title: "Datos, SQL & BI",
      items: [
        "SQL Server avanzado",
        "Procesos ETL",
        "Calidad e integridad del dato",
        "Power BI (DAX, Modelado, KPIs)",
        "Pipelines de datos",
      ],
    },
    {
      num: "03",
      title: "Automatización & IT",
      items: [
        "n8n",
        "Flowise (LangChain)",
        "Genkit",
        "APIs REST",
        "Git / GitHub",
        "Linux & Windows Server",
        "ERP / SGA",
      ],
    },
  ],

  // ── 04 · FORMACIÓN Y DATOS CLAVE ──────────────────────────────────────────
  education: [
    {
      badge: "BOOTCAMP ESPECIALIZADO",
      dates: "Mar. 2026 — Jul. 2026",
      title: "Bootcamp en Ciencia de Datos e Inteligencia Artificial",
      school: "The Bridge · Vitoria-Gasteiz",
      desc: "Python (OOP, Pandas, Scikit-learn), SQL avanzado, Power BI, Machine Learning, Deep Learning, Visión Computacional (YOLOv8) y pipelines de datos.",
    },
    {
      badge: "FORMACIÓN PROFESIONAL SUPERIOR",
      dates: "Sept. 2013 — Ene. 2016",
      title: "FP Grado Superior en Administración de Sistemas (ASIR)",
      school: "CIFP Ciudad Jardín · Vitoria-Gasteiz",
      desc: "Bases de datos relacionales, administración de servidores (Windows Server / Linux), redes y ciberseguridad.",
    },
  ],

  facts: [
    { k: "IDIOMAS", v: "ES · EN · EU", sub: "Castellano nativo · Inglés B1 (HEOI) · Euskera B1 (HABE)" },
    { k: "DISPONIBILIDAD", v: "Inmediata", sub: "Presencial País Vasco / Remoto España" },
    { k: "MOVILIDAD", v: "Carné B", sub: "Vehículo propio · Llodio, País Vasco" },
    { k: "CERTIFICADO LGD", v: "67% LGD", sub: "Certificado de discapacidad (cumplimiento LGD)" },
  ],

  // ── 05 · CONSULTA RÁPIDA DEL CV ───────────────────────────────────────────
  qa: {
    presets: [
      {
        id: "vision",
        tab: "01 Visión / YOLOv8",
        question: "¿Qué resultados has logrado en Visión Computacional y Machine Learning?",
        answer:
          "Desarrollé un sistema <em>end-to-end</em> de <strong>Control de Calidad Industrial</strong> con <strong>Python, YOLOv8 y OpenCV</strong> para detectar piezas defectuosas en tiempo real en planta, alcanzando un <strong>97,2% de Precisión, 94,7% de Recall, 95,9% de F1-Score y 92,1% de mAP@50</strong> con Data Augmentation (Mosaic) y pipeline listo para producción.",
        citations: ["97.2% Precisión · 95.9% F1", "Python · YOLOv8 · OpenCV", "github.com/garrulero"],
      },
      {
        id: "sqlbi",
        tab: "02 SQL Server & BI",
        question: "¿Cuál es tu experiencia en SQL Server, ERP/SGA y Power BI?",
        answer:
          "Sumo <strong>+5 años explotando y administrando SQL Server</strong> para <strong>más de 450 empresas industriales</strong>: 300 empresas en software ERP (<strong>CEINOR</strong>, 2018–2022) y 150 empresas en sistemas SGA de stock y logística (<strong>RDT Ingenieros / SINPEL</strong>, 2024), ahorrando <strong>~8 horas semanales</strong> de gestión manual y combinándolo con <strong>Power BI (DAX, modelado y KPIs)</strong>.",
        citations: ["CEINOR · 300 empresas ERP", "RDT · 150 empresas SGA", "-8 h/sem · Power BI & ETL"],
      },
      {
        id: "agentes",
        tab: "03 Agentes IA & n8n",
        question: "¿Qué soluciones reales has desplegado con LLMs y automatización?",
        answer:
          "Diseñé una <strong>plataforma multi-agente con n8n e IA</strong> para una empresa real de gestión de eventos (The Bridge 2026), centralizando el control operativo y eliminando hojas de cálculo manuales. Además trabajo con <strong>LLMs, RAG, Flowise (LangChain), Function Calling y APIs REST</strong>, y realizo consultoría de automatización Open Source en servidores locales con seguridad 2FA/MFA.",
        citations: ["Multi-Agente n8n (The Bridge)", "LLMs · RAG · Flowise", "Consultoría Open Source + 2FA"],
      },
      {
        id: "idiomas",
        tab: "04 Idiomas & Disponibilidad",
        question: "¿Qué idiomas hablas y cuál es tu disponibilidad?",
        answer:
          "<strong>Castellano nativo</strong>, <strong>Inglés Intermedio B1 (HEOI)</strong> y <strong>Euskera Intermedio B1 (HABE)</strong>. Resido en <strong>Llodio (País Vasco)</strong> con <strong>disponibilidad inmediata</strong> (presencial País Vasco o remoto España), carné B con vehículo propio y <strong>certificado de discapacidad (67% – cumplimiento LGD)</strong>.",
        citations: ["ES Nativo · EN B1 · EU B1", "Disponibilidad inmediata", "67% LGD · Carné B"],
      },
    ],
    keywordReplies: [
      {
        keywords: ["ingles", "inglés", "euskera", "idioma", "idiomas", "english"],
        answer: "<strong>Castellano nativo</strong>, <strong>Inglés Intermedio B1 (HEOI)</strong> y <strong>Euskera Intermedio B1 (HABE)</strong>.",
        citations: ["ES Nativo · EN B1 · EU B1"],
      },
      {
        keywords: ["ubicacion", "ubicación", "llodio", "pais vasco", "país vasco", "remoto", "disponibilidad", "disponible", "carne", "carné", "vehiculo", "vehículo", "lgd", "discapacidad"],
        answer:
          "Resido en <strong>Llodio (País Vasco)</strong> con <strong>disponibilidad inmediata</strong> (presencial País Vasco o remoto en toda España). Dispongo de <strong>carné B y vehículo propio</strong>, además de <strong>certificado de discapacidad (67% – cumplimiento LGD)</strong>.",
        citations: ["Llodio · País Vasco / Remoto España", "Disponibilidad inmediata · 67% LGD"],
      },
      {
        keywords: ["formacion", "formación", "estudios", "bootcamp", "bridge", "asir", "fp"],
        answer:
          "<strong>Bootcamp en Ciencia de Datos e IA</strong> en <strong>The Bridge</strong> (Vitoria-Gasteiz, Mar.–Jul. 2026) y <strong>FP Grado Superior ASIR</strong> en <strong>CIFP Ciudad Jardín</strong> (2013–2016).",
        citations: ["The Bridge · Data Science & IA", "CIFP Ciudad Jardín · ASIR"],
      },
      {
        keywords: ["telefono", "teléfono", "contacto", "correo", "email", "linkedin", "github"],
        answer:
          "Contacto directo en <strong>raulrojovalle@gmail.com</strong> o <strong>+34 625 707 022</strong>. Enlaces: <strong>linkedin.com/in/raul-rojo-valle</strong> y <strong>github.com/garrulero</strong>.",
        citations: ["raulrojovalle@gmail.com", "+34 625 707 022", "github.com/garrulero"],
      },
    ],
  },
};
