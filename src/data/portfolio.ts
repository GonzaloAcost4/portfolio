export interface PipelineNode {
  id: string;
  stage: string;
  label: string;
  sublabel: string;
  tech: string[];
  detail: string;
  guarantee: string;
  snippetTitle: string;
  snippet: string;
}

export type ProjectCategory = 'cloud' | 'data' | 'ai';

export interface FlagshipProject {
  id: string;
  code: string;
  categories: ProjectCategory[];
  disciplines: { code: string; label: string }[];
  shortTitle: string;
  title: string;
  context: string;
  status: string;
  statusKind: 'live' | 'award' | 'core';
  summary: string;
  challenge: string;
  whyItMatters: string;
  myRole: string;
  metrics: { value: string; label: string }[];
  cardMetric: string;
  contributions: string[];
  pipeline: PipelineNode[];
  stack: string[];
  links: {
    repo?: string;
    live?: string;
    presentation?: string;
  };
}

export interface SecondaryProject {
  id: string;
  categories: ProjectCategory[];
  title: string;
  context: string;
  visibility: 'public' | 'private';
  summary: string;
  keyDecision: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface Certification {
  name: string;
  code: string;
  issuer: string;
  highlight?: boolean;
  credentialUrl?: string;
  badgeImage?: string;
}

export interface StackGroup {
  title: string;
  items: string[];
}

export const PROFILE = {
  name: 'Gonzalo Exequiel Acosta',
  shortName: 'Gonzalo Acosta',
  role: 'Data & Cloud Engineering',
  thesis: 'Pipelines que no rompen en producción.',
  intro:
    'Estudiante de 5.º año de Ingeniería en Sistemas (UTN FRRe) y certificado en AWS Cloud & AI. Diseño arquitecturas de datos, modelos dimensionales y flujos en la nube que alguien pueda mantener en seis meses sin llorar.',
  mantra: 'build → measure → optimize → repeat',
  location: 'Resistencia, Chaco · Presencial',
  email: 'gonzaloacosta258@gmail.com',
  phone: '+54 9 3624-168833',
  phoneHref: 'tel:+5493624168833',
  github: 'https://github.com/GonzaloAcost4',
  linkedin: 'https://linkedin.com/in/gonzalo-e-acosta',
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'olist-aws',
    code: 'SYS-01',
    categories: ['cloud', 'data', 'ai'],
    disciplines: [
      { code: 'DE', label: 'Data Eng' },
      { code: 'CL', label: 'Cloud AWS' },
      { code: 'IA', label: 'Bedrock IA' },
    ],
    shortTitle: 'Olist AWS Medallion',
    title: 'Plataforma Analítica E-Commerce Olist en AWS',
    context: 'Bootcamp DataCloud 5.0 — Devlights × AWS',
    status: 'Trabajo Integrador',
    statusKind: 'live',
    cardMetric: '+1,5M registros · AWS',
    summary:
      'Pipeline ELT Medallion en Python (Bronze → Silver → Gold) sobre AWS Lambda, S3 y PostgreSQL DW, con tableros en Metabase y Text-to-SQL en Amazon Bedrock.',
    challenge:
      'Consolidar 11 tablas transaccionales con duplicados geográficos e inconsistencias en fechas logísticas sin perder un centavo en la conciliación, y exponer consultas en lenguaje natural sin abrir huecos de seguridad en el DW.',
    whyItMatters:
      'Sin control de cuadre y validaciones sobre las capas Silver/Gold, cualquier análisis de GMV o logística entrega números distintos según la consulta. Y exponer un LLM directo a la base productiva abre riesgo de SQL destructivo o respuestas alucinadas.',
    myRole:
      'En el equipo de Bootcamp 5.0 fui responsable del pipeline ELT Medallion en Python (8 tablas OLAP), la exportación de snapshots Silver/Gold hacia Amazon S3 y las mejoras de caché, delimitadores de prompt y manejo de errores/stopReason en el asistente con Amazon Bedrock.',
    metrics: [
      { value: '+1,5M', label: 'registros procesados' },
      { value: '8 tablas', label: 'constelación OLAP' },
      { value: 'R$ 15,84M', label: 'reconciliados' },
    ],
    contributions: [
      'Implementé el pipeline ELT Medallion (Bronze → Silver → Gold) en Python con Pandas y Psycopg, con control automático de conteo de filas y montos.',
      'Resolví duplicados de geolocalización por prefijo postal e inconsistencias temporales durante el EDA; modelé 2 hechos, 6 dimensiones y 4 vistas analíticas para Metabase.',
      'Automaticé snapshots Silver/Gold en Amazon S3 y endurecí el asistente Text-to-SQL en Streamlit con Amazon Bedrock (Nova 2 Lite): caché en memoria, delimitadores de prompt, manejo de stopReason y tests con Pytest.',
    ],
    pipeline: [
      {
        id: 'oltp',
        stage: '01 · Ingesta',
        label: 'Supabase → Lambda',
        sublabel: 'EventBridge · Python 3.14',
        tech: ['EventBridge', 'AWS Lambda', 'IAM', 'PostgreSQL 17'],
        detail:
          'Extracción diaria o bajo demanda de las 11 tablas OLTP de ecommerce y marketing hacia la zona cruda del Data Lake.',
        guarantee: 'Ejecución desacoplada sin claves estáticas y monitoreo en CloudWatch.',
        snippetTitle: 'extract_olist_bronze.py',
        snippet: `schedule: cron(0 6 * * ? *) -> AWS Lambda
source:   supabase.ecommerce (11 tablas, 99.441 pedidos)
target:   s3://olist-datalake/bronze/dt=YYYY-MM-DD/
trigger:  SSM SendCommand (sin SSH abierto en EC2)`,
      },
      {
        id: 's3',
        stage: '02 · Data Lake',
        label: 'Amazon S3 Lake',
        sublabel: 'Bronze · Silver · Gold',
        tech: ['Amazon S3', 'boto3', 'Snapshots'],
        detail:
          'Persistencia inmutable de crudos en Bronze y exportación automatizada de snapshots Silver y Gold tras cada transformación.',
        guarantee: 'Reprocesamiento determinístico y auditoría histórica por corrida.',
        snippetTitle: 'export_snapshots_s3.py',
        snippet: `s3://olist-datalake/
├── bronze/   # extract crudo OLTP
├── silver/   # geo normalizada + fechas validadas
└── gold/     # snapshots OLAP listos para consumo`,
      },
      {
        id: 'dw',
        stage: '03 · Warehouse',
        label: 'PostgreSQL 16 DW',
        sublabel: 'Constelación · 8 tablas',
        tech: ['Pandas', 'Psycopg', 'Docker Compose', 'EC2'],
        detail:
          'Orquestador Python en EC2 que limpia anomalías en Silver y construye hecho_pedidos, hecho_items_pedido y 6 dimensiones en Gold.',
        guarantee: 'Cuadre exacto: 99.441 pedidos, 112.650 ítems y R$ 15.843.553,24.',
        snippetTitle: 'audit_gold_totals.sql',
        snippet: `SELECT COUNT(*) AS pedidos,
       SUM(valor_total) AS gmv_auditado
FROM gold.hecho_pedidos;
-- check: 99,441 rows | R$ 15,843,553.24 -> OK`,
      },
      {
        id: 'bi-ai',
        stage: '04 · BI & IA',
        label: 'Metabase + Bedrock',
        sublabel: 'Nova 2 Lite · sqlglot',
        tech: ['Amazon Bedrock', 'Streamlit', 'sqlglot', 'GitHub OIDC'],
        detail:
          'Dashboards ejecutivos en Metabase y asistente Text-to-SQL con rol ia_ro (READ ONLY), validación sintáctica AST y caché en memoria.',
        guarantee: 'Deploy continuo vía GitHub Actions OIDC + notificaciones SNS.',
        snippetTitle: 'bedrock_guard.py',
        snippet: `role:       ia_ro (READ ONLY + statement_timeout)
validator:  sqlglot AST -> solo SELECT sobre gold.*
cache:      in-memory LRU + manejo explícito stopReason`,
      },
    ],
    stack: [
      'AWS Lambda',
      'Amazon S3',
      'EC2',
      'Bedrock',
      'EventBridge',
      'SSM',
      'PostgreSQL',
      'Python',
      'Metabase',
      'Streamlit',
      'Docker',
      'Terraform',
    ],
    links: {
      repo: 'https://github.com/extefano/tpi-bootcamp-devlight-5.0',
      presentation: 'https://devlights-presentacion.prisma-dev.workers.dev',
    },
  },
  {
    id: 'ade-dwh',
    code: 'SYS-02',
    categories: ['data'],
    disciplines: [
      { code: 'DE', label: 'Data Eng' },
      { code: 'DW', label: 'Kimball DW' },
    ],
    shortTitle: 'ADE 2026 DWH & ETL',
    title: 'Data Warehouse y Pipeline ETL Universitario',
    context: 'Análisis de Datos Empresariales — UTN FRRe',
    status: 'Trabajo Integrador',
    statusKind: 'core',
    cardMetric: '+2M registros · SCD 1 & 2',
    summary:
      'ETL en tres capas (Fuentes → Staging → Esquema Estrella en MySQL 8.0) con dimensiones SCD Tipo 1 y 2, carga incremental por watermarks y tests en Docker.',
    challenge:
      'Integrar más de 2 millones de registros desde 11 fuentes académicas manteniendo el historial real de cambios de carrera/estado sin reprocesar toda la base en cada corrida.',
    whyItMatters:
      'Sobrescribir registros de alumnos borra el estado que tenían cuando cursaron o abandonaron. Mantener SCD Tipo 2 e incrementalidad por watermark permite auditoría histórica real con corridas rápidas y reproducibles.',
    myRole:
      'Diseño integral del DDL Staging/DWH en MySQL 8.0, implementación del pipeline inicial e incremental en Python (Pandas, SQLAlchemy, PyMySQL), logging centralizado, pruebas automatizadas de incrementalidad y dockerización.',
    metrics: [
      { value: '+2M', label: 'registros integrados' },
      { value: '11 fuentes', label: 'normalizadas' },
      { value: 'SCD 1 & 2', label: 'historial completo' },
    ],
    contributions: [
      'Diseñé el DDL de Staging y Data Warehouse (esquema estrella) en MySQL 8.0 junto al orquestador en Python con Pandas, SQLAlchemy y PyMySQL.',
      'Implementé dimensiones SCD Tipo 1 y Tipo 2, lógica determinística de deduplicación y reglas automatizadas para identificar casos de deserción estudiantil.',
      'Construí la carga incremental con marcas de agua (watermarks) y UPSERT, logging estructurado por etapa y suite de verificación en Docker Compose.',
    ],
    pipeline: [
      {
        id: 'csv',
        stage: '01 · Fuentes',
        label: '11 Fuentes CSV',
        sublabel: 'EDA · Perfilado',
        tech: ['Python', 'Pandas', 'Jupyter'],
        detail:
          'Análisis exploratorio sobre alumnos, inscripciones, exámenes, cursos, programas y facultades para mapear nulos, duplicados y claves rotas.',
        guarantee: 'Contratos de columnas verificados antes de abrir transacción.',
        snippetTitle: 'orquestador.py',
        snippet: `sources: 11 archivos operativos (+2.0M filas)
checks:  integridad referencial, nulos y claves compuestas
output:  lote validado hacia UniversidadSTG`,
      },
      {
        id: 'stg',
        stage: '02 · Staging',
        label: 'MySQL Staging',
        sublabel: 'Limpieza · Dedup',
        tech: ['MySQL 8.0', 'SQLAlchemy', 'PyMySQL'],
        detail:
          'Normalización de tipos, estandarización de fechas y deduplicación determinística en una base intermedia aislada del DWH.',
        guarantee: 'Entorno 100% reproducible con docker-compose.yml.',
        snippetTitle: 'carga_staging.py',
        snippet: `engine:  mysql+pymysql://stg_user@mysql:3306/UniversidadSTG
mode:    bulk load + normalización de tipos
dedup:   clave natural + timestamp de actualización`,
      },
      {
        id: 'star',
        stage: '03 · Estrella',
        label: 'DWH + SCD 1/2',
        sublabel: 'Watermarks · UPSERT',
        tech: ['Kimball', 'SCD Tipo 1/2', 'UPSERT'],
        detail:
          'Carga inicial y pipeline incremental por marcas de agua cerrando vigencias en SCD Tipo 2 y aplicando reglas de deserción.',
        guarantee: 'Idempotencia comprobada con run_test.py y test_data_incremental.sql.',
        snippetTitle: 'carga_incremental.py',
        snippet: `watermark = get_last_loaded_ts(dwh_conn)
delta     = extract_since(stg_conn, watermark)
apply_scd2(dim_estudiante, delta)  # cierra fecha_fin + inserta versión
upsert_facts(hecho_inscripcion, delta)`,
      },
      {
        id: 'logs',
        stage: '04 · Auditoría',
        label: 'Logs & Analítica',
        sublabel: 'Observabilidad · BI',
        tech: ['logging_config.py', 'SQL OLAP'],
        detail:
          'Registro centralizado de tiempos, filas insertadas/actualizadas y errores, acompañado de informes de visualización y análisis avanzado.',
        guarantee: 'Cada corrida deja traza completa para diagnóstico inmediato.',
        snippetTitle: 'logging_config.py',
        snippet: `[INFO] step=incremental_load inserted=1420 updated=88 scd2_closed=19
[INFO] step=desertion_rules flagged=34 elapsed=4.18s status=OK`,
      },
    ],
    stack: [
      'Python',
      'Pandas',
      'SQLAlchemy',
      'PyMySQL',
      'MySQL 8.0',
      'Kimball',
      'SCD 1 y 2',
      'Docker Compose',
    ],
    links: {
      repo: 'https://github.com/GonzaloAcost4/ADE2026_TpiUniversidad',
    },
  },
  {
    id: 'inu-geo',
    code: 'SYS-03',
    categories: ['cloud', 'data', 'ai'],
    disciplines: [
      { code: 'CL', label: 'Edge Cloud' },
      { code: 'GI', label: 'PostGIS' },
      { code: 'IA', label: 'LLM Fallback' },
    ],
    shortTitle: 'INU Alerta Geoespacial',
    title: 'INU — Ingesta Geoespacial y Analítica de Alertas',
    context: 'Devlights · HackIAthon 2026 — Equipo 11',
    status: '1.º Puesto · HackIAthon',
    statusKind: 'award',
    cardMetric: '1.º Puesto · PostGIS + APIs',
    summary:
      'Ingesta multimodal por webhooks (WhatsApp/Telegram) en Supabase Edge Functions, enriquecimiento con WeatherAPI/IA y mapa de calor en PostgreSQL + PostGIS.',
    challenge:
      'Convertir reportes ciudadanos caóticos (audios, fotos, direcciones informales) en datos geoespaciales confiables y priorizados en tiempo real durante una tormenta.',
    whyItMatters:
      'Durante una emergencia hídrica, un reporte duplicado o sin contexto climático solo genera ruido. Cruzar ubicación con lluvia real, polígonos oficiales y decaimiento temporal separa los focos críticos activos de alertas vencidas.',
    myRole:
      'Como parte del Equipo 11 ganador del 1.º puesto, trabajé en la integración del flujo de reportes, normalización de ubicaciones cortas y simplificación de modales de detalle sobre el mapa analítico.',
    metrics: [
      { value: '1.º Puesto', label: 'HackIAthon Devlights' },
      { value: 'APIs + IA', label: 'WeatherAPI · Groq · Gemini' },
      { value: 'PostGIS', label: 'scoring y mapa de calor' },
    ],
    contributions: [
      'Construí el pipeline event-driven en Supabase Edge Functions para ingestar webhooks de WhatsApp y Telegram (texto, audio e imágenes) con máquina de estados y Cloud Storage.',
      'Integré enriquecimiento por APIs externas: WeatherAPI por coordenadas GPS, geocodificación con fuzzy matching contra catálogos oficiales de calles, geodatos de barrios (IDECORR) y centros de salud.',
      'Orquesté inferencia multimodal (Gemini con fallback automático a Groq) y modelé PostgreSQL + PostGIS con RLS y scoring de severidad con decaimiento temporal para mapas de calor en Next.js.',
    ],
    pipeline: [
      {
        id: 'bot',
        stage: '01 · Ingesta',
        label: 'Webhooks Mensajería',
        sublabel: 'WhatsApp · Telegram',
        tech: ['Supabase Edge Functions', 'Deno', 'State Machine'],
        detail:
          'Recepción en tiempo real de reportes multimodales con sesiones persistentes en PostgreSQL y carga de evidencia en Storage.',
        guarantee: 'Máquina de estados tolerante a fallos y reintentos.',
        snippetTitle: 'telegram-bot/index.ts',
        snippet: `webhook -> Edge Function (Deno)
session -> user_sessions (TTL + max 3 reintentos)
media   -> Cloud Storage (foto_url firmada)`,
      },
      {
        id: 'api',
        stage: '02 · APIs & IA',
        label: 'Clima, IA y Geodatos',
        sublabel: 'WeatherAPI · Gemini/Groq',
        tech: ['WeatherAPI', 'Gemini', 'Groq Fallback', 'Fuzzy Match'],
        detail:
          'Transcripción de audio, validación visual de incidentes, cruce meteorológico por GPS y matching contra calles y barrios IDECORR.',
        guarantee: 'Fallback automático entre proveedores de IA para baja latencia.',
        snippetTitle: '_shared/weather.ts + geocode.ts',
        snippet: `weather  = fetchWeatherAPI(lat, lon)
street   = fuzzyMatch(input, calles_corrientes_resistencia.csv)
vision   = geminiFlash(img) ?? groqLlamaVision(img)`,
      },
      {
        id: 'gis',
        stage: '03 · PostGIS',
        label: 'PostgreSQL + PostGIS',
        sublabel: 'EPSG:4326 · RLS',
        tech: ['PostGIS', 'Row Level Security', 'Migrations'],
        detail:
          'Persistencia espacial de reportes, polígonos de barrios, zonas seguras y centros de salud con control estricto de escritura.',
        guarantee: 'Escritura exclusiva vía service_role y lectura pública filtrada.',
        snippetTitle: 'postgis_barrios.sql',
        snippet: `SELECT b.nombre AS barrio, COUNT(r.id) AS reportes_activos
FROM reports r
JOIN barrios_idecorr b ON ST_Contains(b.geom, r.location)
GROUP BY b.nombre;`,
      },
      {
        id: 'score',
        stage: '04 · Analítica',
        label: 'Scoring & Heatmap',
        sublabel: 'Decaimiento temporal',
        tech: ['scoring.ts', 'Next.js', 'Leaflet'],
        detail:
          'Cálculo de severidad ponderada con decaimiento temporal para priorizar focos activos sobre incidentes viejos en el mapa de calor.',
        guarantee: 'Visualización en vivo del riesgo real por barrio y región.',
        snippetTitle: '_shared/scoring.ts',
        snippet: `severity = baseWeight(tipo) * rainFactor(weather)
decayed  = severity * Math.exp(-lambda * hoursElapsed)
-> alimenta mapa de calor y alertas en Next.js`,
      },
    ],
    stack: [
      'Supabase Edge',
      'PostgreSQL',
      'PostGIS',
      'RLS',
      'WeatherAPI',
      'Groq',
      'Gemini',
      'Next.js',
    ],
    links: {
      live: 'https://inu-app.inu-bdc.workers.dev/',
      repo: 'https://github.com/tomas-lp/hackIAthon-2026-nkc',
    },
  },
];

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    id: 'alura-rag',
    categories: ['ai', 'cloud'],
    title: 'Agente Conversacional con RAG',
    context: 'Oracle ONE Tech AI Builder · Alura',
    visibility: 'public',
    summary:
      'Agente de consultas en lenguaje natural sobre base documental vectorizada en ChromaDB, dockerizado y desplegado en Render.',
    keyDecision:
      'Separación modular (rag.py, agent.py, config.py) con tests en Pytest y despliegue reproducible vía Dockerfile + render.yaml.',
    stack: ['Python', 'LangChain', 'ChromaDB', 'Groq', 'Streamlit', 'Docker'],
    repoUrl: 'https://github.com/GonzaloAcost4/Challenge-ALURA-Agente',
    liveUrl: 'https://challenge-alura-agente-ggi9.onrender.com',
  },
  {
    id: 'comprobacion-pagos',
    categories: ['data', 'cloud'],
    title: 'Conciliación y Auditoría de Pagos',
    context: 'Sistema en producción · Caso de estudio',
    visibility: 'private',
    summary:
      'Plataforma financiera para verificación de transferencias y arqueos por turnos bajo operación continua de alto volumen.',
    keyDecision:
      '+30 migraciones en Supabase PL/pgSQL con RLS, fencing de escrituras concurrentes, throttling contra API MercadoPago y scripts de backfill en Cloudflare Workers.',
    stack: ['Cloudflare Workers', 'Supabase', 'PL/pgSQL', 'RLS', 'TypeScript'],
  },
  {
    id: 'ci-cd-sonar',
    categories: ['cloud'],
    title: 'Pipeline CI/CD y Quality Gate',
    context: 'Ingeniería de Software · DevOps / QA',
    visibility: 'public',
    summary:
      'Automatización de integración continua, tests unitarios y control de calidad estático antes de cada despliegue.',
    keyDecision:
      'GitHub Actions integrado con SonarCloud (Quality Gate, vulnerabilidades, coverage) y Vitest bloqueando regresiones.',
    stack: ['GitHub Actions', 'SonarCloud', 'Vitest', 'CI/CD'],
    repoUrl: 'https://github.com/GonzaloAcost4/Integraci-n-Continua',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'AWS Certified Cloud Practitioner',
    code: '2026',
    issuer: 'Amazon Web Services',
    highlight: true,
    credentialUrl:
      'https://www.credly.com/badges/c785c222-0140-4345-bb77-96af745fbfa8/linked_in_profile',
    badgeImage: './badges/aws-cloud.png',
  },
  {
    name: 'AWS Certified AI Practitioner',
    code: '2026',
    issuer: 'Amazon Web Services',
    highlight: true,
    credentialUrl:
      'https://www.credly.com/badges/7ed3ec80-d93e-482b-8b18-7578d63ae28b/linked_in_profile',
    badgeImage: './badges/aws-ai.png',
  },
  {
    name: 'OCI Certified AI Foundations Associate',
    code: '2026',
    issuer: 'Oracle Cloud Infrastructure',
    highlight: true,
    credentialUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=FA4556BD5F22581B636A94B025BEBDA76FD6D28015830E86CCEFDFCFCAF96587',
    badgeImage: './badges/oci-ai.png',
  },
  {
    name: 'Bootcamp DataCloud 5.0',
    code: '2026',
    issuer: 'Devlights × AWS',
    credentialUrl: 'https://academy.devlights.com/certificados/82XC2ZAJMB',
    badgeImage: './badges/devlights.png',
  },
  {
    name: 'ONE Tech AI Builder',
    code: '2026',
    issuer: 'Oracle / Alura Latam',
    credentialUrl: 'https://cursos.alura.com.br/certificate/2c7d10d7-8951-4b3a-abf7-d93999ca313b?lang=pt_BR',
    badgeImage: './badges/alura.png',
  },
  {
    name: 'Desarrollo basado en Agentes con Kiro',
    code: '2026',
    issuer: 'AWS / CódigoFacilito',
    credentialUrl: 'https://codigofacilito.com/certificates/102489f9-8129-424b-9c7c-32ae1cb70947',
    badgeImage: './badges/codigofacilito.png',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    title: 'Cloud & Infraestructura',
    items: [
      'AWS S3',
      'AWS Lambda',
      'AWS EC2',
      'EventBridge',
      'AWS SSM',
      'SNS & CloudWatch',
      'IAM',
      'Terraform',
      'Ansible',
      'Docker Compose',
      'Supabase',
      'Cloudflare Workers',
      'Linux',
    ],
  },
  {
    title: 'Datos, SQL & BI',
    items: [
      'Python',
      'Pandas',
      'Psycopg',
      'SQLAlchemy',
      'PostgreSQL',
      'PostGIS',
      'MySQL 8.0',
      'PL/pgSQL',
      'Medallion ELT',
      'Kimball SCD 1/2',
      'Metabase',
    ],
  },
  {
    title: 'IA Aplicada & Automatización',
    items: [
      'Amazon Bedrock',
      'sqlglot',
      'RAG & ChromaDB',
      'LangChain',
      'Gemini',
      'Groq',
      'Streamlit',
      'Pytest',
      'GitHub Actions',
      'n8n',
    ],
  },
];

export type ProjectModule = 'datos' | 'fullstack' | 'ia';

export interface ModuleProjectItem {
  id: string;
  module: ProjectModule;
  context: string;
  title: string;
  status: string;
  firstPlace?: string;
  summary: string;
  detailedDescription: string;
  challenge: string;
  contributions: string[];
  myRole: string;
  metric?: string;
  stack: string[];
  image: string;
  imageHint: string;
  flagshipId?: string;
  liveUrl?: string;
  repoUrl?: string;
  presentationUrl?: string;
}

export const PROJECTS_BY_MODULE: Record<ProjectModule, ModuleProjectItem[]> = {
  datos: [
    {
      id: 'datos-olist',
      module: 'datos',
      context: 'Devlights × AWS',
      title: 'Plataforma Analítica E-Commerce Olist en AWS',
      status: 'Trabajo Integrador',
      firstPlace: '1.º puesto · Bootcamp DataCloud 5.0 (Devlights × AWS)',
      summary:
        'Agarramos más de 1,5 millones de registros de ventas reales de un e-commerce, los limpiamos de forma automática en AWS y los llevamos a tableros claros con un chat para preguntar sobre las ventas.',
      detailedDescription:
        'Fue nuestro trabajo final en el Bootcamp DataCloud 5.0 de Devlights con AWS. Usamos datos reales de Olist, una tienda online brasileña con ventas, productos, clientes, envíos y reseñas, y armamos todo el circuito en la nube: los datos entran solos cada día, se limpian y terminan en tableros de Metabase y en un asistente al que le podés preguntar en español común qué se vendió más o cómo fueron las entregas.',
      challenge:
        'Los datos venían repartidos en 11 tablas distintas, con códigos postales repetidos y fechas de entrega rotas. Teníamos que juntar todo sin perder ni un centavo en los totales y evitar que el chat con IA pudiera tocar la base o inventar números.',
      contributions: [
        'Armé el proceso en Python que agarra los datos crudos, los va limpiando por etapas (Bronce, Plata y Oro) y chequea que los totales de pedidos y montos cierren.',
        'Corregí duplicados de ubicación y fechas raras antes de dejar las tablas listas para consultar en los tableros.',
        'Automaticé el guardado de copias en Amazon S3 y mejoré el chat con IA para que responda más rápido con caché, no se salga de tema y avise bien si algo falla.',
      ],
      myRole:
        'En el equipo me encargué del pipeline en Python, de subir los respaldos a S3 y de pulir la seguridad y velocidad del chat con IA en Bedrock.',
      metric: '+1,5M registros · R$ 15,84M auditados',
      stack: [
        'AWS Lambda',
        'Amazon S3',
        'AWS EC2',
        'Amazon Bedrock',
        'EventBridge',
        'AWS SSM',
        'SNS & CloudWatch',
        'IAM',
        'PostgreSQL',
        'Python',
        'Pandas',
        'Psycopg',
        'Metabase',
        'Streamlit',
        'sqlglot',
        'Pytest',
        'Docker Compose',
        'Terraform',
        'GitHub Actions',
      ],
      image: './projects/olist.png',
      imageHint: 'olist.png',
      flagshipId: 'olist-aws',
      repoUrl: 'https://github.com/extefano/tpi-bootcamp-devlight-5.0',
      presentationUrl: 'https://devlights-presentacion.prisma-dev.workers.dev',
    },
    {
      id: 'datos-ade',
      module: 'datos',
      context: 'UTN FRRe · Análisis de Datos Empresariales',
      title: 'Data Warehouse y Pipeline ETL Universitario',
      status: 'Trabajo Integrador',
      summary:
        'Junté más de 2 millones de datos académicos de 11 archivos distintos para limpiarlos y dejarlos listos para analizar cómo rinden los alumnos y detectar abandono a tiempo.',
      detailedDescription:
        'Trabajo integrador de la materia Análisis de Datos Empresariales. Armé desde cero una base pensada para contestar preguntas típicas de una universidad: cuántos entran, en qué materias se traban y quiénes pueden llegar a dejar. Toma 11 CSV con alumnos, cursos, docentes y exámenes, los depura y cuando llega información nueva carga solo lo que cambió.',
      challenge:
        'En una base común, si un alumno cambia de carrera o estado, pisás el dato viejo y perdés su historia. La idea era guardar todos esos cambios sobre más de 2 millones de filas sin que cada actualización tardara una eternidad ni generara duplicados.',
      contributions: [
        'Diseñé las tablas en MySQL y programé todo el flujo de extracción, limpieza y carga en Python.',
        'Sumé reglas para guardar el historial de cambios de cada alumno, sacar repetidos y marcar posibles casos de deserción.',
        'Hice la carga incremental para procesar solo novedades, dejé logs claros de cada corrida y lo empaqueté en Docker con pruebas para poder correrlo igual en cualquier PC.',
      ],
      myRole:
        'Diseño del modelo de datos, programación del ETL completo en Python, logs, tests y armado en Docker.',
      metric: '+2M registros · 11 fuentes · SCD 1 & 2',
      stack: [
        'Python',
        'Pandas',
        'SQLAlchemy',
        'PyMySQL',
        'MySQL 8.0',
        'Kimball SCD 1/2',
        'Docker Compose',
        'Git',
      ],
      image: './projects/ade.svg',
      imageHint: 'ade.svg',
      flagshipId: 'ade-dwh',
      repoUrl: 'https://github.com/GonzaloAcost4/ADE2026_TpiUniversidad',
    },
  ],
  fullstack: [
    {
      id: 'fs-prisma',
      module: 'fullstack',
      context: 'Seminario · UTN FRRe',
      title: 'PRISMA — CRM de Gestión de Mantenimientos',
      status: 'Trabajo Integrador',
      summary:
        'App web y móvil para que empresas lleven el inventario de equipos, organicen órdenes de reparación y sigan los mantenimientos sin depender de planillas ni mensajes sueltos.',
      detailedDescription:
        'PRISMA nació para ordenar el día a día de un área de mantenimiento técnico. Permite cargar equipos, ubicaciones y proveedores, abrir tickets y órdenes de reparación (programadas o urgentes), asignar técnicos en vivo y ver cómo viene el servicio en gráficos claros. También se puede instalar en el celular para escanear códigos QR o leer etiquetas con la cámara.',
      challenge:
        'Unificar todo el seguimiento de cada equipo sin que los mantenimientos preventivos bloquearan las reparaciones urgentes, y lograr que usarlo desde el teléfono en campo fuera rápido y cómodo.',
      contributions: [
        'Trabajé en las pantallas principales: panel de análisis, inventario, órdenes de mantenimiento, tareas de técnicos, ubicaciones y usuarios.',
        'Ajusté reglas en la base de Supabase para evitar cruces entre órdenes preventivas y correctivas, controlar garantías y permitir reabrir tareas cuando hace falta.',
        'Integra actualizaciones en tiempo real, gráficos de seguimiento y herramientas prácticas como escaneo QR/barras y lectura de texto en fotos.',
      ],
      myRole:
        'Desarrollo fullstack en equipo: vistas web, conexión en vivo con Supabase y reglas SQL de las órdenes de reparación.',
      metric: 'PWA · Supabase Realtime · QR/OCR · Recharts',
      stack: [
        'React',
        'TypeScript',
        'Vite',
        'Supabase',
        'PostgreSQL',
        'Cloudflare Workers',
        'PWA',
        'Three.js',
        'Git',
      ],
      image: './projects/prisma.jpg',
      imageHint: 'prisma.jpg',
      repoUrl: 'https://github.com/agusmeneses/seminario',
    },
    {
      id: 'fs-inu',
      module: 'fullstack',
      context: 'Devlights · HackIAthon 2026',
      title: 'INU — Alerta Temprana Geoespacial',
      status: 'Trabajo Colaborativo',
      firstPlace: '1.º puesto · HackIAthon Devlights 2026',
      summary:
        'Mapa en tiempo real que junta reportes de inundaciones mandados por vecinos por WhatsApp o Telegram, los cruza con el clima y la IA, y marca dónde está más complicado.',
      detailedDescription:
        'Proyecto ganador del 1.º puesto en la HackIAthon de Devlights 2026. Cuando llueve fuerte en Corrientes o Resistencia, cualquiera puede avisar por WhatsApp o Telegram mandando texto, audio o foto. La plataforma entiende el mensaje con IA, lo valida con el clima de esa zona y lo pinta en un mapa de calor junto con centros de evacuación y atención médica.',
      challenge:
        'En medio de una tormenta la gente avisa rápido, con audios cortos o direcciones incompletas. Había que convertir esos mensajes desordenados en alertas útiles al instante, dándole prioridad a lo más reciente.',
      contributions: [
        'Armamos bots en WhatsApp y Telegram que guían al usuario paso a paso para mandar ubicación y foto.',
        'Conectamos Gemini (con Groq de respaldo) para entender audios e imágenes, validar calles contra los catálogos oficiales y cruzar todo con el clima actual.',
        'Construimos el mapa interactivo con zonas de riesgo según gravedad y antigüedad, más accesos rápidos a ayuda y centros cercanos.',
      ],
      myRole:
        'En el Equipo 11 me tocó integrar parte del flujo de reportes, hacer más cortas y legibles las ubicaciones en el mapa y simplificar las ventanas de detalle.',
      metric: 'PostGIS · Next.js 16 · Gemini + Groq',
      stack: [
        'Next.js',
        'TypeScript',
        'Supabase Edge Functions',
        'PostgreSQL',
        'PostGIS',
        'Leaflet',
        'WeatherAPI',
        'Gemini',
        'Groq',
        'Whisper',
        'RLS',
      ],
      image: './projects/inu.png',
      imageHint: 'inu.png',
      flagshipId: 'inu-geo',
      liveUrl: 'https://inu-app.inu-bdc.workers.dev/',
      repoUrl: 'https://github.com/tomas-lp/hackIAthon-2026-nkc',
    },
  ],
  ia: [
    {
      id: 'ia-rag',
      module: 'ia',
      context: 'Oracle ONE · Alura',
      title: 'Agente Conversacional con RAG',
      status: 'Trabajo Integrador',
      summary:
        'Un chat con IA al que le cargás documentos PDF y te responde preguntas en lenguaje común citando exactamente de qué archivo sacó cada dato.',
      detailedDescription:
        'Lo armé para consultar documentación larga sin tener que ponerse a leer cientos de páginas. En vez de tirar respuestas genéricas, primero busca los fragmentos que importan dentro de los PDFs cargados y después arma la respuesta indicando las fuentes. Está empaquetado con Docker y subido online para probarlo directo.',
      challenge:
        'Hacer que el modelo se apegue solo a lo que dicen los documentos cargados, sin inventar, y dejar el código prolijo para poder sumar archivos nuevos fácil.',
      contributions: [
        'Separé el proyecto en módulos claros: lectura y búsqueda en documentos, lógica del chat y configuración.',
        'Armé la búsqueda semántica sobre PDFs con ChromaDB y LangChain, usando Groq para que las respuestas salgan rápido.',
        'Agregué tests, lo dockericé y lo publiqué online para que cualquiera pueda entrar a probarlo.',
      ],
      myRole:
        'Desarrollo completo de punta a punta: código, pruebas, Docker y despliegue.',
      metric: 'RAG · ChromaDB · Docker + Render',
      stack: ['Python', 'LangChain', 'ChromaDB', 'Groq', 'Streamlit', 'Docker', 'Pytest', 'Render'],
      image: './projects/rag.png',
      imageHint: 'rag.png',
      liveUrl: 'https://challenge-alura-agente-ggi9.onrender.com',
      repoUrl: 'https://github.com/GonzaloAcost4/Challenge-ALURA-Agente',
    },
    {
      id: 'ia-workshop-aws',
      module: 'ia',
      context: 'AWS Learning Day · UTN FRRe',
      title: 'Agente de IA y Workshop de Prompt Engineering en AWS',
      status: 'Workshop AWS',
      summary:
        'Taller práctico donde armamos un asistente de la UTN FRRe en Amazon Bedrock y escribimos una guía simple para aprender a hacer buenos prompts y evitar que la IA invente.',
      detailedDescription:
        'Material y práctica del AWS Learning Day en Resistencia. La idea fue bajar a tierra cómo crear un chatbot conectado a PDFs reales de la facultad con Amazon Bedrock y explicar con ejemplos claros cómo redactar buenas instrucciones, poner límites y probar que las respuestas sean confiables.',
      challenge:
        'Explicar conceptos de IA generativa y diseño de prompts de una manera simple y aplicable, para que cualquiera pudiera llevarse su propio asistente funcionando sin perderse en teoría.',
      contributions: [
        'Redacté la guía de Prompt Engineering con principios básicos, 5 técnicas con ejemplos, errores típicos y una checklist rápida.',
        'Configuré la plantilla del prompt y las reglas del asistente UTN FRRe para responder solo con la guía académica en PDF.',
        'Todo integrado sobre Amazon Bedrock, S3 Vectors, Lambda, API Gateway, Amplify y CloudFormation.',
      ],
      myRole:
        'Armado de la guía práctica de Prompt Engineering y configuración del agente sobre Amazon Bedrock.',
      metric: 'Amazon Bedrock · Prompt Engineering · S3 Vectors',
      stack: [
        'Amazon Bedrock',
        'Amazon S3',
        'AWS Lambda',
        'API Gateway',
        'AWS Amplify',
        'CloudFormation',
        'S3 Vectors',
      ],
      image: './projects/workshop-aws-ia.png',
      imageHint: 'workshop-aws-ia.png',
    },
  ],
};

export const OUTSIDE_THE_COMPILER = [
  {
    label: 'Disciplina medible',
    text: 'Entrenamiento de hipertrofia 4 días por semana. Progreso incremental, constancia y métricas — exactamente igual que mantener un pipeline en producción.',
  },
  {
    label: 'Optimización de mecánicas',
    text: 'League of Legends, Smash Bros Ultimate y servidores modeados de Minecraft. Si hay un sistema con reglas, busco dónde está el cuello de botella.',
  },
  {
    label: 'Johncito',
    text: 'Gato y Senior Engineer de apoyo emocional. Supervisa cada migración SQL desde el escritorio.',
  },
];
