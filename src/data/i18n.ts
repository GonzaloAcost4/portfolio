import type { ProjectModule } from './portfolio';

export type Lang = 'es' | 'en';

export interface ProjectTranslation {
  context?: string;
  title?: string;
  status?: string;
  firstPlace?: string;
  summary: string;
  detailedDescription: string;
  challenge: string;
  contributions: string[];
  myRole: string;
  metric?: string;
}

export interface PipelineStageTranslation {
  stage: string;
  label: string;
  sublabel: string;
  detail: string;
}

export const UI_COPY = {
  es: {
    greeting: 'Hola, soy',
    rolesRight: 'FullStack & IA',
    statement:
      'Vivo en Resistencia, Chaco y estoy en 5.º año de Ingeniería en Sistemas en la UTN FRRe. Me gusta armar pipelines de datos, aplicaciones web y herramientas con IA que funcionen en el día a día y se entiendan sin vueltas.',
    talk: 'Hablemos',
    talkTitle: 'Escribir correo en Gmail',
    copyEmailTitle: 'Copiar dirección de correo',
    downloadPdf: 'Descargar PDF',
    downloadPdfAria: 'Descargar currículum en PDF',
    emailCopied: 'Correo copiado',
    nav: {
      about: 'Sobre mí',
      projects: 'Proyectos',
      certs: 'Certs',
      certsFull: 'Certificaciones',
      stack: 'Stack',
      contact: 'Contacto',
    },
    about: {
      title: 'Sobre mí',
      pastTitle: 'Pasado',
      pastText:
        'Arranqué Ingeniería en Sistemas en la UTN FRRe porque me daba curiosidad entender cómo funciona todo atrás de la pantalla. De a poco me fui metiendo en bases de datos, servidores y código para resolver cosas reales.',
      presentTitle: 'Presente',
      presentText:
        'Hoy curso 5.º año, sigo certificándome en cloud e IA y laburo bastante con Python, SQL, AWS y React. Me tomo el desarrollo igual que el gym: constancia, ir midiendo lo que hago y mejorar un poco cada semana.',
      futureTitle: 'Futuro',
      futureText:
        'Busco sumarme a un equipo donde haya problemas concretos de datos o cloud para resolver, aprender de gente que ya tiene camino recorrido y seguir creciendo con proyectos que realmente se usen.',
    },
    projects: {
      title: 'Proyectos',
      modulesAria: 'Módulos de proyectos',
      modules: {
        datos: 'Datos',
        fullstack: 'FullStack',
        ia: 'IA',
      } as Record<ProjectModule, string>,
      viewDetail: 'Ver detalle',
      demo: 'Demo',
      github: 'GitHub',
      mainTechAria: 'Tecnologías principales',
    },
    certs: {
      title: 'Certificaciones y formación',
      degree: 'Ingeniería en Sistemas de Información',
      degreeMeta: 'UTN FRRe · 5.º año · 2020 — Act.',
    },
    timeline: {
      title: 'Recorrido',
      items: [
        {
          date: '2026',
          title: 'HackIAthon Devlights',
          tag: '1.º puesto · Equipo 11',
          detail: 'Prototipo funcional de punta a punta construido en equipo bajo presión de tiempo.',
        },
        {
          date: '2026',
          title: 'Bootcamp DataCloud 5.0 · Devlights × AWS',
          tag: '1.º puesto · Track Data & Cloud',
          detail: 'Cierre de cohorte defendiendo la arquitectura cloud end-to-end frente al jurado.',
        },
        {
          date: '2026',
          title: 'AWS Learning Day · Resistencia',
          tag: 'Workshop',
          detail: 'Práctica abierta de Prompt Engineering y agentes con Amazon Bedrock.',
        },
      ],
    },
    stack: {
      title: 'Stack',
      usedIn: 'Usado en',
      generalUse: 'Uso general / entorno',
    },
    contact: {
      title: '¿Querés...',
      pillars: [
        {
          title: 'ofrecer un puesto?',
          text: 'Estoy abierto a roles junior o trainee en Data, Cloud o FullStack, presencial en Resistencia o Corrientes, o remoto. Si buscás sumar a alguien con base sólida y ganas de resolver, escribime.',
        },
        {
          title: 'conectar?',
          text: 'Siempre suma conocer gente del rubro, intercambiar ideas sobre datos, cloud o código y aprender de quienes vienen recorriendo este camino hace más tiempo.',
        },
        {
          title: 'armar algo juntos?',
          text: 'Me interesan los proyectos concretos: pipelines, aplicaciones web o herramientas con IA que sirvan de verdad. Si tenés un problema o una idea, charlamos.',
        },
      ],
      emailLabel: 'Email',
      pdfLabel: 'CV',
      location: 'Resistencia, Chaco',
    },
    modal: {
      closeAria: 'Cerrar detalle del proyecto',
      descriptionTitle: 'Descripción detallada',
      challengeTitle: 'El desafío',
      builtTitle: 'Qué construí',
      archTitle: 'Arquitectura y código',
      stagesAria: 'Etapas del flujo',
      copy: 'Copiar',
      copied: 'Copiado',
      roleTitle: 'Mi rol',
      stackTitle: (n: number) => `Stack completo (${n})`,
      liveDemo: 'Demo en vivo',
      viewCode: 'Ver código',
      presentation: 'Presentación',
    },
  },
  en: {
    greeting: "Hi, I'm",
    rolesRight: 'FullStack & AI',
    statement:
      "I live in Resistencia, Chaco (Argentina) and I'm a senior Systems Engineering student at UTN FRRe. I build data pipelines, web apps, and practical AI tools that work reliably day to day and stay easy to understand.",
    talk: "Let's talk",
    talkTitle: 'Compose email in Gmail',
    copyEmailTitle: 'Copy email address',
    downloadPdf: 'Download PDF',
    downloadPdfAria: 'Download PDF resume',
    emailCopied: 'Email copied',
    nav: {
      about: 'About',
      projects: 'Projects',
      certs: 'Certs',
      certsFull: 'Certifications',
      stack: 'Stack',
      contact: 'Contact',
    },
    about: {
      title: 'About me',
      pastTitle: 'Past',
      pastText:
        'I started Systems Engineering at UTN FRRe out of curiosity about how everything works behind the screen. Step by step I got into databases, servers, and software built to solve real problems.',
      presentTitle: 'Present',
      presentText:
        "I'm in my 5th year, earning cloud and AI certifications, and working daily with Python, SQL, AWS, and React. I approach engineering the same way I approach the gym: consistency, tracking progress, and getting a little better every week.",
      futureTitle: 'Future',
      futureText:
        "I'm looking to join a team tackling real data or cloud problems, learn from experienced engineers, and keep growing on products people actually use.",
    },
    projects: {
      title: 'Projects',
      modulesAria: 'Project modules',
      modules: {
        datos: 'Data',
        fullstack: 'FullStack',
        ia: 'AI',
      } as Record<ProjectModule, string>,
      viewDetail: 'View details',
      demo: 'Live',
      github: 'GitHub',
      mainTechAria: 'Core technologies',
    },
    certs: {
      title: 'Certifications & education',
      degree: 'B.S. in Information Systems Engineering',
      degreeMeta: 'UTN FRRe · 5th year · 2020 — Present',
    },
    timeline: {
      title: 'Highlights',
      items: [
        {
          date: '2026',
          title: 'HackIAthon Devlights',
          tag: '1st place · Team 11',
          detail: 'Shipped a working end-to-end prototype as a team under tight sprint time.',
        },
        {
          date: '2026',
          title: 'DataCloud Bootcamp 5.0 · Devlights × AWS',
          tag: '1st place · Track Data & Cloud',
          detail: 'Presented and defended the full AWS cloud architecture to conclude the cohort.',
        },
        {
          date: '2026',
          title: 'AWS Learning Day · Resistencia',
          tag: 'Workshop',
          detail: 'Hands-on Prompt Engineering and AI agents session on Amazon Bedrock.',
        },
      ],
    },
    stack: {
      title: 'Stack',
      usedIn: 'Used in',
      generalUse: 'General / workflow',
    },
    contact: {
      title: 'Want to...',
      pillars: [
        {
          title: 'offer a role?',
          text: "I'm open to junior or trainee roles in Data, Cloud, or FullStack — onsite in Resistencia or Corrientes, or remote. If your team values solid fundamentals and ownership, reach out.",
        },
        {
          title: 'connect?',
          text: "Always glad to meet people in tech, trade notes on data, cloud, or software, and learn from folks who've been down the road longer.",
        },
        {
          title: 'build something?',
          text: "I enjoy practical work: pipelines, web apps, and useful AI tools. If you have a real problem or an idea worth building, let's talk.",
        },
      ],
      emailLabel: 'Email',
      pdfLabel: 'CV',
      location: 'Resistencia, Chaco, Argentina',
    },
    modal: {
      closeAria: 'Close project details',
      descriptionTitle: 'Overview',
      challengeTitle: 'The challenge',
      builtTitle: 'What I built',
      archTitle: 'Architecture & code',
      stagesAria: 'Pipeline stages',
      copy: 'Copy',
      copied: 'Copied',
      roleTitle: 'My role',
      stackTitle: (n: number) => `Full stack (${n})`,
      liveDemo: 'Live demo',
      viewCode: 'Source code',
      presentation: 'Deck',
    },
  },
} as const;

export const STACK_GROUP_EN: Record<string, string> = {
  'Cloud & Infraestructura': 'Cloud & Infrastructure',
  'Datos, SQL & BI': 'Data, SQL & BI',
  'IA Aplicada & Automatización': 'Applied AI & Automation',
};

export const CERT_NAME_EN: Record<string, string> = {
  'Desarrollo basado en Agentes con Kiro': 'Agent-based Development with Kiro',
};

export const PROJECT_EN: Record<string, ProjectTranslation> = {
  'datos-olist': {
    title: 'Olist E-Commerce Analytics Platform on AWS',
    status: 'Capstone Project',
    firstPlace: '1st place · DataCloud Bootcamp 5.0 · Track Data & Cloud',
    summary:
      'We took 1.5M+ real e-commerce sales records, cleaned them automatically on AWS, and turned them into clear dashboards plus a chat interface to ask questions about sales.',
    detailedDescription:
      'Our capstone for the Devlights × AWS DataCloud Bootcamp 5.0. Using real data from Olist (a Brazilian online marketplace covering orders, products, customers, deliveries, and reviews), we built the full cloud flow: data lands daily, gets cleaned in stages, and powers Metabase dashboards plus an AI assistant where you can ask plain-language questions about revenue or shipping.',
    challenge:
      'Data came split across 11 tables with duplicated zip codes and broken delivery timestamps. We had to merge everything without losing a cent in reconciliation while keeping the AI assistant from touching production tables or hallucinating numbers.',
    contributions: [
      'Built the Python pipeline that ingests raw data, cleans it through Bronze/Silver/Gold stages, and verifies order counts and revenue totals.',
      'Fixed geolocation duplicates and date anomalies before publishing analytics-ready tables.',
      'Automated snapshot backups to Amazon S3 and improved the AI chat with in-memory caching, strict prompts, and clear error handling.',
    ],
    myRole:
      'Owned the Python ELT pipeline, automated S3 backups, and hardened the security and latency of the Bedrock AI assistant.',
    metric: '1.5M+ records · R$ 15.84M audited',
  },
  'datos-ade': {
    context: 'UTN FRRe · Enterprise Data Analytics',
    title: 'University Data Analytics',
    status: 'Capstone Project',
    summary:
      'Consolidated 2M+ academic records from 11 source files, cleaned them, and modeled a warehouse to analyze student performance and detect dropouts early.',
    detailedDescription:
      'Capstone project for Enterprise Data Analytics. Built from scratch to answer everyday university questions: enrollment trends, bottleneck courses, and students at risk of dropping out. It processes 11 CSV files covering students, courses, faculty, and exams, loading only changes on subsequent runs.',
    challenge:
      'In a standard database, changing a student’s major or status overwrites history. We needed full change tracking over 2M+ rows without slow full reloads or duplicates.',
    contributions: [
      'Designed the MySQL schemas and wrote the complete Python extraction, cleaning, and loading pipeline.',
      'Added SCD Type 1/2 rules to preserve student history, remove duplicates, and flag potential dropout cases.',
      'Implemented watermark-based incremental loads, clear run logs, and Dockerized tests for reproducible execution.',
    ],
    myRole:
      'End-to-end data modeling, Python ETL implementation, structured logging, tests, and Docker setup.',
    metric: '2M+ records · 11 sources · SCD 1 & 2',
  },
  'fs-prisma': {
    context: 'Senior Seminar · UTN FRRe',
    title: 'PRISMA — Maintenance Management CRM',
    status: 'Capstone Project',
    summary:
      'Web and mobile app helping teams track equipment inventory, schedule repairs, and follow maintenance orders without relying on spreadsheets or scattered chats.',
    detailedDescription:
      'PRISMA was built to bring order to technical maintenance teams. It lets you register assets, locations, and vendors, open scheduled or urgent work orders, assign technicians in real time, and monitor performance with clear charts. It installs on mobile as a PWA to scan QR codes or read labels with the camera.',
    challenge:
      'Unifying the lifecycle of every asset so preventive schedules never blocked urgent repairs, while keeping the mobile field experience fast and simple.',
    contributions: [
      'Worked on core views: analytics dashboard, asset inventory, maintenance orders, technician tasks, locations, and users.',
      'Refined Supabase SQL rules to prevent conflicts between preventive and corrective orders, handle warranties, and allow safe reopening.',
      'Integrated realtime updates, tracking charts, QR/barcode scanning, and OCR label reading.',
    ],
    myRole:
      'Fullstack team development: web screens, realtime Supabase integration, and SQL workflow rules.',
    metric: 'PWA · Supabase Realtime · QR/OCR · Recharts',
  },
  'fs-inu': {
    title: 'INU — Early-Warning & Geospatial Monitoring System',
    status: 'Team Project',
    firstPlace: '1st place',
    summary:
      'Real-time map that collects flood reports sent by citizens via WhatsApp or Telegram, cross-checks them with live weather and AI, and highlights critical zones.',
    detailedDescription:
      '1st place winner at the Devlights HackIAthon 2026. During heavy storms in Corrientes or Resistencia, anyone can send text, voice notes, or photos via WhatsApp or Telegram. AI parses the message, weather data validates the report, and everything appears on a heatmap alongside evacuation centers and medical stations.',
    challenge:
      'During a storm people send quick voice notes or incomplete addresses. We had to turn messy reports into reliable, prioritized alerts in real time.',
    contributions: [
      'Built WhatsApp and Telegram bots that guide users step by step to share location and photos.',
      'Connected Gemini (with Groq fallback) to parse audio and images, match official street catalogs, and enrich with live weather.',
      'Built the interactive heatmap weighted by severity and recency, with quick access to nearby shelters.',
    ],
    myRole:
      'On Team 11 I integrated parts of the reporting flow, shortened map locations for readability, and simplified detail modals.',
    metric: 'PostGIS · Next.js 16 · Gemini + Groq',
  },
  'ia-rag': {
    title: 'Conversational RAG Agent',
    status: 'Capstone Project',
    summary:
      'An AI chat where you upload PDF documents and ask plain-language questions, getting grounded answers with exact source citations.',
    detailedDescription:
      'Built to query long documentation without reading hundreds of pages. Instead of generic answers, it retrieves the most relevant passages from uploaded PDFs first and replies citing its sources. Dockerized and deployed online to test directly.',
    challenge:
      'Keeping the model strictly grounded in the uploaded files with no hallucinations, while structuring the code so new documents are easy to add.',
    contributions: [
      'Split the codebase into clean modules: document indexing/retrieval, agent logic, and configuration.',
      'Implemented semantic search over PDFs with ChromaDB and LangChain, powered by Groq for fast responses.',
      'Added tests, Dockerized the app, and deployed it online for live testing.',
    ],
    myRole: 'End-to-end development: code, tests, Docker setup, and cloud deployment.',
    metric: 'RAG · ChromaDB · Docker + Render',
  },
  'ia-workshop-aws': {
    title: 'AI Agent & Prompt Engineering Workshop on AWS',
    status: 'AWS Workshop',
    summary:
      'Hands-on workshop where we built a UTN FRRe assistant on Amazon Bedrock and wrote a practical guide on writing clear prompts that prevent hallucinations.',
    detailedDescription:
      'Content and live demo from AWS Learning Day in Resistencia. The goal was to demystify building a chatbot grounded in real university PDFs on Amazon Bedrock, paired with a straightforward guide on prompt design, guardrails, and output checks.',
    challenge:
      'Explaining generative AI and prompt engineering clearly enough for anyone to walk away with a working assistant without getting lost in theory.',
    contributions: [
      'Wrote the Prompt Engineering guide covering core principles, 5 techniques with examples, common pitfalls, and a quick checklist.',
      'Configured the system prompt and guardrails so the assistant answers strictly from the academic PDF.',
      'Wired everything on Amazon Bedrock, S3 Vectors, Lambda, API Gateway, Amplify, and CloudFormation.',
    ],
    myRole:
      'Authored the hands-on Prompt Engineering guide and configured the Amazon Bedrock agent.',
    metric: 'Amazon Bedrock · Prompt Engineering · S3 Vectors',
  },
};

export const PIPELINE_EN: Record<string, PipelineStageTranslation> = {
  oltp: {
    stage: '01 · Ingest',
    label: 'Supabase → Lambda',
    sublabel: 'EventBridge · Python 3.14',
    detail:
      'Daily or on-demand extraction of 11 e-commerce and marketing OLTP tables into the raw zone of the Data Lake.',
  },
  s3: {
    stage: '02 · Data Lake',
    label: 'Amazon S3 Lake',
    sublabel: 'Bronze · Silver · Gold',
    detail:
      'Immutable raw storage in Bronze plus automated Silver and Gold snapshot exports after each run.',
  },
  dw: {
    stage: '03 · Warehouse',
    label: 'PostgreSQL 16 DW',
    sublabel: 'Constellation · 8 tables',
    detail:
      'Python orchestrator on EC2 that cleans anomalies in Silver and builds fact tables and 6 dimensions in Gold.',
  },
  'bi-ai': {
    stage: '04 · BI & AI',
    label: 'Metabase + Bedrock',
    sublabel: 'Nova 2 Lite · sqlglot',
    detail:
      'Executive Metabase dashboards and a read-only Text-to-SQL assistant validated with sqlglot AST and caching.',
  },
  csv: {
    stage: '01 · Sources',
    label: '11 CSV Sources',
    sublabel: 'EDA · Profiling',
    detail:
      'Exploratory profiling across students, enrollments, exams, courses, programs, and schools to catch nulls and broken keys.',
  },
  stg: {
    stage: '02 · Staging',
    label: 'MySQL Staging',
    sublabel: 'Cleaning · Dedup',
    detail:
      'Type normalization, date standardization, and deterministic deduplication in an isolated staging database.',
  },
  star: {
    stage: '03 · Star Schema',
    label: 'DWH + SCD 1/2',
    sublabel: 'Watermarks · UPSERT',
    detail:
      'Initial and watermark-based incremental loads closing SCD Type 2 validity windows and flagging dropouts.',
  },
  logs: {
    stage: '04 · Audit',
    label: 'Logs & Analytics',
    sublabel: 'Observability · BI',
    detail:
      'Centralized logging of timings, inserted/updated rows, and errors alongside analytics reports.',
  },
  bot: {
    stage: '01 · Ingest',
    label: 'Messaging Webhooks',
    sublabel: 'WhatsApp · Telegram',
    detail:
      'Real-time ingestion of multimodal reports with persistent PostgreSQL sessions and Cloud Storage media uploads.',
  },
  api: {
    stage: '02 · APIs & AI',
    label: 'Weather, AI & Geo',
    sublabel: 'WeatherAPI · Gemini/Groq',
    detail:
      'Audio transcription, visual validation, GPS weather enrichment, and fuzzy street/neighborhood matching.',
  },
  gis: {
    stage: '03 · PostGIS',
    label: 'PostgreSQL + PostGIS',
    sublabel: 'EPSG:4326 · RLS',
    detail:
      'Spatial storage of reports, neighborhood polygons, safe zones, and health centers with strict RLS rules.',
  },
  score: {
    stage: '04 · Analytics',
    label: 'Scoring & Heatmap',
    sublabel: 'Time decay',
    detail:
      'Weighted severity scoring with time decay so active critical zones stand out over stale reports.',
  },
};
