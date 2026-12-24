export type Service = {
  slug: string;
  icon: "code" | "sparkles" | "bot" | "cloud" | "workflow";
  title: string;
  summary: string;
  description: string;
  painPoints: string[];
  approach: { title: string; description: string }[];
  deliverables: string[];
  techStack: string[];
  relatedCaseSlugs: string[];
  commitments?: { label: string; value: string }[];
  /** Producto propio que sirve de ejemplo real del servicio. */
  showcase?: { href: string; image: string; imageAlt: string; title: string; description: string };
};

export const services: Service[] = [
  {
    slug: "desarrollo-de-software-a-medida",
    icon: "code",
    title: "Desarrollo de software a medida",
    summary:
      "Sistemas construidos alrededor de tus procesos: ERPs, plataformas de cobranza, portales y herramientas internas.",
    description:
      "Diseñamos y construimos el software que tu empresa necesita, sin forzarte a adaptar tus procesos a un producto genérico. Desde ERPs completos hasta portales de clientes y herramientas internas, cada sistema se construye alrededor de cómo realmente opera tu negocio.",
    painPoints: [
      "El software genérico te obliga a cambiar tus procesos en vez de adaptarse a ellos.",
      "Tus sistemas actuales no se comunican entre sí y generas trabajo duplicado.",
      "Necesitas integraciones específicas (facturación, bancos, proveedores) que ningún producto estándar ofrece.",
    ],
    approach: [
      { title: "Descubrimiento", description: "Mapeamos tus procesos actuales, reglas de negocio y los sistemas con los que debe convivir el nuevo software." },
      { title: "Arquitectura", description: "Definimos el modelo de datos, las integraciones y la infraestructura antes de escribir código de producción." },
      { title: "Sprints con Scrum", description: "Entregamos en ciclos cortos para que valides funcionalidad real desde las primeras semanas." },
      { title: "Soporte evolutivo", description: "Acompañamos el crecimiento del sistema con mantenimiento y nuevas funcionalidades." },
    ],
    deliverables: [
      "Aplicación web a medida (frontend + backend)",
      "Modelo de datos y documentación técnica",
      "Integraciones con tus sistemas actuales",
      "Plan de soporte y mantenimiento",
    ],
    techStack: ["Next.js", "Node.js", "APIs REST", "PostgreSQL / SQL Server"],
    relatedCaseSlugs: ["vsynergy-erp-edehsa", "ci-systeem-cio", "desarrollo-software-generali-ecuador"],
    commitments: [
      { label: "Entregas funcionales", value: "cada 2 semanas" },
      { label: "MVP en producción", value: "8 a 12 semanas" },
      { label: "Código fuente", value: "es suyo" },
      { label: "Soporte", value: "equipo propio" },
    ],
  },
  {
    slug: "implementacion-de-ia",
    showcase: {
      href: "/ai-office",
      image: "/images/projects/ai-office-dashboard.webp",
      imageAlt: "Centro de operaciones de AI Office con el estado de los agentes de IA y las tareas del equipo",
      title: "Así usamos la IA en nuestro propio equipo",
      description:
        "AI Office es la oficina virtual donde DAZZSOFT trabaja con 10 agentes de IA: planifican proyectos, redactan análisis y entregan resultados que una persona revisa y aprueba.",
    },
    icon: "sparkles",
    title: "Implementación de IA",
    summary:
      "Integramos modelos de lenguaje y automatización inteligente dentro de los sistemas que ya usas, sin reconstruir todo desde cero.",
    description:
      "Llevamos capacidades de inteligencia artificial —búsqueda semántica, clasificación de documentos, generación de respuestas, análisis de datos— a tus sistemas actuales. No se trata de adoptar IA por moda, sino de resolver cuellos de botella concretos en tu operación.",
    painPoints: [
      "Tu equipo dedica horas a leer, clasificar o resumir documentos manualmente.",
      "Tienes datos históricos que podrían anticipar problemas, pero nadie los analiza a tiempo.",
      "Quieres ofrecer respuestas instantáneas a clientes sin contratar más personal.",
    ],
    approach: [
      { title: "Diagnóstico de casos de uso", description: "Identificamos en qué procesos la IA genera ahorro real de tiempo o mejora la calidad de las decisiones." },
      { title: "Prueba de concepto", description: "Validamos el enfoque con datos reales antes de comprometer presupuesto en una solución completa." },
      { title: "Integración", description: "Conectamos el modelo elegido con tus sistemas actuales mediante APIs seguras." },
      { title: "Monitoreo y ajuste", description: "Medimos precisión y costo del uso de IA, y ajustamos prompts o modelos en el tiempo." },
    ],
    deliverables: [
      "Prueba de concepto validada con tus datos",
      "Integración de IA en tu sistema o flujo actual",
      "Panel de monitoreo de uso y costos",
      "Documentación de prompts y lineamientos de uso",
    ],
    techStack: ["APIs de modelos de lenguaje", "Embeddings / búsqueda semántica", "Node.js", "Bases de datos vectoriales"],
    relatedCaseSlugs: [],
  },
  {
    slug: "agentes-ia-para-empresas",
    showcase: {
      href: "/ai-office",
      image: "/images/projects/ai-office-office.webp",
      imageAlt: "Oficina virtual de AI Office en pixel art con el equipo humano y los agentes de IA en sus escritorios",
      title: "Mira agentes de IA trabajando de verdad",
      description:
        "En AI Office, nuestros 10 agentes (desarrollo, DevOps, calidad, soporte, finanzas y más) reciben tareas, colaboran entre sí y piden aprobación antes de cada acción importante.",
    },
    icon: "bot",
    title: "Agentes IA para empresas",
    summary:
      "Agentes que ejecutan tareas completas —no solo responden preguntas— conectados a tus sistemas internos.",
    description:
      "Construimos agentes de IA capaces de ejecutar tareas de varios pasos dentro de tu operación: atender consultas de clientes con acceso a tu información real, dar seguimiento a casos, o coordinar tareas entre distintos sistemas. Van un paso más allá de un chatbot: actúan, no solo conversan.",
    painPoints: [
      "Tu equipo de atención repite las mismas respuestas a preguntas frecuentes todo el día.",
      "Los chatbots genéricos no tienen acceso a tu información real y frustran al cliente.",
      "Hay tareas de coordinación entre sistemas que dependen de que una persona esté disponible.",
    ],
    approach: [
      { title: "Definición de alcance", description: "Delimitamos qué puede decidir el agente por sí mismo y cuándo debe escalar a una persona." },
      { title: "Conexión a tus sistemas", description: "Damos al agente acceso controlado a la información que necesita para responder con precisión." },
      { title: "Pruebas supervisadas", description: "El agente opera en paralelo con tu equipo antes de asumir conversaciones reales." },
      { title: "Puesta en producción", description: "Desplegamos con límites claros, registro de conversaciones y posibilidad de intervención humana." },
    ],
    deliverables: [
      "Agente conectado a tus sistemas internos",
      "Reglas de escalamiento a un humano",
      "Historial y trazabilidad de conversaciones",
      "Panel de revisión y ajuste de respuestas",
    ],
    techStack: ["Orquestación de agentes", "APIs de modelos de lenguaje", "Automatización RPA", "Integraciones vía API"],
    relatedCaseSlugs: ["rpa-generali-ecuador"],
  },
  {
    slug: "devops-cloud",
    icon: "cloud",
    title: "DevOps & Cloud",
    summary:
      "Migración de servidores, contenedores Docker, despliegues automatizados y buenas prácticas de seguridad, con infraestructura en AWS.",
    description:
      "Modernizamos la infraestructura sobre la que corre tu software: migramos servidores a la nube, contenerizamos aplicaciones con Docker y automatizamos despliegues en AWS para que cada actualización sea rápida, segura y reversible.",
    painPoints: [
      "Tu infraestructura actual es difícil de escalar o depende de un solo servidor físico.",
      "Cada despliegue es manual, lento y propenso a errores.",
      "No tienes visibilidad clara de costos ni del estado de tu infraestructura en la nube.",
    ],
    approach: [
      { title: "Auditoría de infraestructura", description: "Revisamos tu arquitectura actual, costos y puntos de riesgo." },
      { title: "Contenerización", description: "Empaquetamos tus aplicaciones con Docker para despliegues consistentes en cualquier entorno." },
      { title: "Migración a AWS", description: "Movemos la infraestructura a AWS con una arquitectura dimensionada a tu operación real." },
      { title: "CI/CD", description: "Automatizamos pruebas y despliegues para reducir el tiempo entre un cambio y su salida a producción." },
    ],
    deliverables: [
      "Infraestructura contenerizada y documentada",
      "Pipeline de CI/CD",
      "Entorno en AWS dimensionado a tu operación",
      "Buenas prácticas de seguridad y respaldo",
    ],
    techStack: ["AWS", "Docker", "CI/CD", "Linux"],
    relatedCaseSlugs: ["devops-ecuare"],
  },
  {
    slug: "automatizacion-rpa",
    icon: "workflow",
    title: "Automatización RPA",
    summary:
      "Robots que ejecutan tareas repetitivas 24/7 para que tu equipo se enfoque en lo importante.",
    description:
      "Diseñamos robots de software (RPA) que replican tareas manuales y repetitivas entre tus sistemas: digitación de datos, conciliaciones, generación de reportes o cruces de información entre plataformas que no se conectan entre sí.",
    painPoints: [
      "Tu equipo pasa horas copiando datos entre sistemas, hojas de cálculo y correos.",
      "Los errores de digitación manual generan retrabajo y afectan la calidad de la información.",
      "Las tareas repetitivas no escalan: contratar más personal no resuelve el cuello de botella.",
    ],
    approach: [
      { title: "Mapeo del proceso", description: "Documentamos paso a paso la tarea manual que se va a automatizar, incluyendo excepciones." },
      { title: "Diseño del robot", description: "Construimos el flujo de automatización replicando la lógica validada con tu equipo." },
      { title: "Pruebas en paralelo", description: "El robot corre junto al proceso manual hasta confirmar que los resultados coinciden." },
      { title: "Monitoreo continuo", description: "Supervisamos la ejecución y ajustamos el robot si los sistemas de origen cambian." },
    ],
    deliverables: [
      "Robot de automatización en producción",
      "Documentación del proceso automatizado",
      "Alertas ante fallos o excepciones",
      "Reporte de horas ahorradas",
    ],
    techStack: ["RPA", "APIs", "Scripting", "Integración entre sistemas"],
    relatedCaseSlugs: ["rpa-generali-ecuador"],
  },
];

export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);
