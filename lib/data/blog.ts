export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readingMinutes: number;
  tag: string;
  content: { heading?: string; paragraphs: string[] }[];
};

/**
 * Contenido de ejemplo (placeholder). Reemplaza por artículos reales antes de publicar.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "erp-a-medida-vs-software-generico",
    title: "ERP a medida vs. software genérico: cómo decidir",
    excerpt:
      "Un software genérico es más rápido de implementar, pero no siempre se adapta a cómo opera realmente tu empresa. Esto es lo que conviene evaluar antes de decidir.",
    date: "2026-09-02",
    readingMinutes: 6,
    tag: "ERP",
    content: [
      {
        paragraphs: [
          "Cuando una empresa crece, llega el momento en que las hojas de cálculo y las herramientas sueltas dejan de ser suficientes. Ahí aparece la pregunta: ¿conviene adoptar un ERP genérico o construir uno a medida?",
        ],
      },
      {
        heading: "Cuándo un software genérico es suficiente",
        paragraphs: [
          "Si tus procesos son estándar —ventas, inventario y finanzas sin reglas particulares— un producto genérico puede cubrir tu necesidad más rápido y a menor costo inicial.",
        ],
      },
      {
        heading: "Cuándo conviene un ERP a medida",
        paragraphs: [
          "Cuando tu operación tiene reglas de negocio específicas, integraciones particulares con proveedores o bancos, o procesos que ningún producto estándar modela bien, forzar esos procesos dentro de un software genérico termina generando más trabajo manual, no menos.",
          "Un ERP a medida también evita pagar por módulos que no usas y te permite priorizar primero lo que más impacta tu operación.",
        ],
      },
      {
        heading: "Cómo lo evaluamos con nuestros clientes",
        paragraphs: [
          "En DAZZSOFT empezamos siempre con una fase de descubrimiento: mapeamos los procesos reales antes de proponer una solución, para que la decisión —a medida o no— esté basada en tu operación y no en una tendencia.",
        ],
      },
    ],
  },
  {
    slug: "como-empezar-con-agentes-ia-en-tu-empresa",
    title: "Cómo empezar con agentes de IA sin arriesgar tus procesos",
    excerpt:
      "Los agentes de IA pueden ejecutar tareas completas, no solo responder preguntas. Así es como recomendamos dar los primeros pasos de forma controlada.",
    date: "2026-10-14",
    readingMinutes: 7,
    tag: "Inteligencia Artificial",
    content: [
      {
        paragraphs: [
          "Un agente de IA no es simplemente un chatbot: puede consultar tus sistemas, tomar decisiones dentro de reglas definidas y ejecutar acciones de varios pasos. Esa capacidad es poderosa, pero también exige un despliegue cuidadoso.",
        ],
      },
      {
        heading: "Empieza con un alcance acotado",
        paragraphs: [
          "El primer agente no debería manejar todo tu proceso de atención. Elige un flujo específico y bien definido —responder consultas sobre el estado de un caso, por ejemplo— donde el costo de un error sea bajo.",
        ],
      },
      {
        heading: "Define cuándo debe escalar a una persona",
        paragraphs: [
          "Un buen agente sabe reconocer sus límites. Establecer reglas claras de escalamiento a un humano es tan importante como lo que el agente puede hacer por sí mismo.",
        ],
      },
      {
        heading: "Mide antes de escalar",
        paragraphs: [
          "Antes de ampliar el alcance de un agente, revisa el historial de conversaciones reales: dónde acertó, dónde escaló y dónde conviene ajustar las reglas.",
        ],
      },
    ],
  },
  {
    slug: "rpa-vs-automatizacion-con-ia",
    title: "RPA vs. automatización con IA: ¿cuándo usar cada una?",
    excerpt:
      "RPA e inteligencia artificial no son excluyentes: resuelven problemas distintos. Esto es lo que conviene automatizar con cada enfoque.",
    date: "2026-11-05",
    readingMinutes: 5,
    tag: "Automatización",
    content: [
      {
        paragraphs: [
          "Es común confundir RPA con inteligencia artificial, pero resuelven tipos de problemas distintos y, en muchos casos, se complementan.",
        ],
      },
      {
        heading: "RPA: tareas con reglas claras y repetitivas",
        paragraphs: [
          "Un robot RPA es ideal cuando la tarea sigue siempre los mismos pasos: copiar datos entre sistemas, generar un reporte con el mismo formato, conciliar información estructurada.",
        ],
      },
      {
        heading: "IA: tareas que requieren interpretar información",
        paragraphs: [
          "Cuando la tarea implica interpretar texto libre, responder preguntas variadas o tomar decisiones con información ambigua, la inteligencia artificial complementa —o reemplaza— lo que un robot de reglas fijas no puede hacer.",
        ],
      },
      {
        heading: "El enfoque combinado",
        paragraphs: [
          "En varios proyectos usamos RPA para mover y preparar los datos, y un agente de IA para la parte que requiere interpretación o conversación con el usuario final.",
        ],
      },
    ],
  },
];

export const getPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);
