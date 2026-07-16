export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  repo?: string;
  featured?: boolean;
  category?: string;
};

export const projects: Project[] = [
  {
    id: "text-to-sql-erp",
    name: "Text-to-SQL ERP",
    tagline: "Agente en lenguaje natural para consultar el ERP en español",
    description:
      "API en FastAPI que traduce preguntas en español a consultas T-SQL seguras sobre una vista del ERP Profit Plus, usando LangChain + Ollama. Valida que el modelo solo genere sentencias SELECT y reintenta la generación si el SQL falla, devolviendo además una respuesta en lenguaje natural anclada estrictamente a los datos obtenidos.",
    stack: ["Python", "FastAPI", "LangChain", "Ollama", "SQLAlchemy", "SQL Server"],
    highlights: [
      "Bloqueo por regex de sentencias destructivas (INSERT/UPDATE/DELETE/DROP/ALTER/EXEC/...) antes de ejecutar el SQL generado por el LLM",
      "Reintentos automáticos pasando el error anterior como contexto al modelo",
      "Respuesta en lenguaje natural que no inventa datos fuera del resultado de la query",
    ],
    featured: true,
    category: "IA · Backend",
  },
  {
    id: "profit-api",
    name: "Profit API Integration",
    tagline: "Gateway en TypeScript con arquitectura hexagonal para el ERP",
    description:
      "API RESTful y consumidor de eventos que integra Profit Plus 2k8 (SQL Server) con ecommerce y apps externas. Arquitectura hexagonal (entidades, casos de uso, repositorios), transacciones SQL atómicas para pedidos, cola RabbitMQ con reconexión automática y webhooks de confirmación.",
    stack: ["TypeScript", "Node.js", "Express", "SQL Server", "RabbitMQ", "Docker", "Zod"],
    highlights: [
      "Arquitectura hexagonal: casos de uso desacoplados del framework y la base de datos",
      "Cola RabbitMQ con heartbeat y reconexión automática, sin pérdida silenciosa de pedidos",
      "Cálculo de crédito y cobranza cruzando facturas pendientes con conversión Bs↔USD",
      "Transacciones SQL atómicas al insertar pedidos y verificar niveles de precio",
    ],
    featured: true,
    category: "Arquitectura · Backend",
  },
  {
    id: "sistema-auditoria",
    name: "Sistema de Auditoría de Vendedores",
    tagline: "Backend + SPA que consolida 3 bases de datos y Bitrix24 en un panel",
    description:
      "Sistema completo (API Node/Express + SPA en React) para auditar la gestión de vendedores en campo. El backend consolida el ERP Profit Plus (SQL Server), la app móvil de ventas (MySQL) y la base de auditoría propia, además de sincronizar clientes con Bitrix24 CRM. El frontend visualiza KPIs, mapas de geolocalización y genera reportes en Excel/PDF.",
    stack: ["Node.js", "Express", "React", "Vite", "TailwindCSS", "SQL Server", "MySQL", "JWT", "Leaflet"],
    highlights: [
      "Cruce de coordenadas Profit vs Bitrix24 con fórmula de Haversine para detectar clientes mal geolocalizados",
      "12 queries a SQL Server en paralelo (Promise.all) para el dashboard de KPIs por vendedor",
      "Consultas de fecha sargables (sin CONVERT/MONTH/YEAR en el predicado) para aprovechar índices",
      "Batches de hasta 2000 IDs por request para respetar el límite de parámetros de MSSQL",
    ],
    featured: true,
    category: "Full-Stack · Datos",
  },
  {
    id: "syncwareapp",
    name: "SyncWareApp",
    tagline: "App móvil de logística y ventas en campo, offline-first",
    description:
      "Aplicación React Native (Expo) para la fuerza de ventas y logística: registro de visitas con geolocalización, gestión de facturas y recaudos, guías de carga con escaneo de códigos y confirmación electrónica de entregas. Sincroniza con Profit Plus y Bitrix24, con modo offline que sincroniza al recuperar conexión.",
    stack: ["React Native", "Expo", "React Navigation", "AsyncStorage", "Expo Camera", "Expo Location"],
    highlights: [
      "Modo offline con sincronización automática al recuperar conexión",
      "Escaneo de códigos de barra para validar despachos y recepciones",
      "Integración en tiempo real con Profit Plus y Bitrix24",
    ],
    repo: "https://github.com/JoseAGalviz/SyncWareApp",
  },
  {
    id: "api-app",
    name: "API de Gestión Comercial + Bot WhatsApp",
    tagline: "API de clientes/facturas/guías con bot de WhatsApp asistido por IA",
    description:
      "API en Node/Express para gestión de clientes, facturas y guías, con un bot de WhatsApp (Baileys) que responde consultas usando Google Gemini. Conecta simultáneamente contra SQL Server y MySQL.",
    stack: ["Node.js", "Express", "Baileys", "Google Gemini", "SQL Server", "MySQL", "JWT"],
    highlights: [
      "Bot de WhatsApp conectado a Gemini para consultas conversacionales",
      "Autenticación JWT y rate limiting",
      "Doble conexión SQL Server + MySQL dentro de la misma API",
    ],
  },
  {
    id: "gestion-pedidos",
    name: "Multi-DB Query Tool",
    tagline: "Panel interno para consultar SQL Server y MySQL desde un solo lugar",
    description:
      "Backend en Express y frontend en React para ejecutar y visualizar consultas contra múltiples motores de base de datos desde una sola interfaz, con autenticación propia.",
    stack: ["Node.js", "Express", "React", "Vite", "SQL Server", "MySQL", "JWT"],
    highlights: [
      "Panel único para consultar dos motores de base de datos distintos",
      "Autenticación con JWT y bcrypt",
    ],
  },
  {
    id: "profit-sync",
    name: "Profit Sync",
    tagline: "Sincronizador de tablas de SQL Server hacia MySQL con panel propio",
    description:
      "Herramienta con UI en React para configurar credenciales de conexión, previsualizar datos de origen y sincronizar tablas de Profit Plus (SQL Server) hacia una base MySQL replicada, con historial de sincronizaciones.",
    stack: ["Node.js", "Express", "React", "Vite", "SQLite", "SQL Server", "MySQL"],
    highlights: [
      "Configuración de credenciales y prueba de conexión desde la UI, sin archivos .env",
      "Historial de sincronización con estado y duración por corrida",
      "Detección de insert/update/sin-cambios fila por fila",
    ],
  },
  {
    id: "proyecto-almacen",
    name: "Sistema de Gestión de Almacén",
    tagline: "Sistema para chequeo, devoluciones, traslados y embalaje",
    description:
      "Conjunto de módulos en PHP para la operación de almacén: chequeo de pedidos, devoluciones, traslados entre ubicaciones, embalaje, gestión de trabajadores y estadísticas, con exportación de reportes a Excel.",
    stack: ["PHP", "PhpSpreadsheet", "MySQL"],
    highlights: [
      "Exportación de reportes y estadísticas a Excel",
      "Módulos independientes por proceso operativo (chequeo, devoluciones, traslados, embalaje)",
    ],
  },
  {
    id: "crm-pro",
    name: "CRM Pro 2.0",
    tagline: "CRM completo con pipeline Kanban, chat en tiempo real y 2FA",
    description:
      "Sistema CRM full stack (React + Vite, Node/Express, SQLite) para gestionar contactos, empresas, negocios, tareas, actividades y notas. Incluye dashboard con métricas en tiempo real, búsqueda global y chat interno con Socket.IO.",
    stack: ["React", "Vite", "Node.js", "Express", "SQLite", "Socket.IO", "JWT"],
    highlights: [
      "Pipeline de negocios en Kanban con drag & drop, health score y probabilidad de cierre",
      "Chat en tiempo real con confirmaciones de lectura, indicadores de escritura y notificaciones",
      "Búsqueda global (Ctrl+K) sobre contactos, empresas, negocios, tareas y contenido de notas",
      "Autenticación JWT con rotación de refresh token y verificación en dos pasos (2FA)",
    ],
    featured: true,
    category: "Full-Stack · Tiempo real",
    repo: "https://github.com/JoseAGalviz/CRM-2.0",
  },
  {
    id: "finanzas-app",
    name: "FinanzasApp",
    tagline: "App de finanzas personales offline-first en React Native",
    description:
      "Aplicación móvil (Expo + React Native) para control financiero personal que funciona sin conexión, con toda la data en SQLite local. Soporta múltiples monedas, metas de ahorro, transacciones recurrentes y respaldo exportable.",
    stack: ["React Native", "Expo", "SQLite", "React Navigation"],
    highlights: [
      "100% offline: sin backend ni conexión requerida, toda la data vive en SQLite local",
      "Multi-moneda (USD/COP/VES) con patrimonio neto, presupuestos y metas de ahorro",
      "Fotos de recibos, notificaciones locales y exportación/importación de respaldo en CSV/JSON",
    ],
    repo: "https://github.com/JoseAGalviz/FinanzasApp",
  },
  {
    id: "profit-a2",
    name: "API ERP A2 (dBase)",
    tagline: "API de solo lectura para un ERP legado basado en archivos dBase",
    description:
      "API REST en Node/Express que conecta aplicaciones externas al ERP A2 (a2 Softway), leyendo directamente sus archivos .dat en formato dBase III/IV / DBISAM en vez de SQL Server. Diseñada exclusivamente de solo lectura para no corromper los índices internos del ERP.",
    stack: ["Node.js", "Express", "JWT"],
    highlights: [
      "Lectura directa de archivos .dbf sin tocar la lógica interna de indexado del ERP",
      "Módulos de clientes, artículos/inventario, proveedores, ventas y cuentas por cobrar",
    ],
  },
];
