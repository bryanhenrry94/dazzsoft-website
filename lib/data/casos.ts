export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  sector: string;
  summary: string;
  image?: string;
  externalLink?: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial?: { quote: string; author: string; role: string };
  serviceSlugs: string[];
};

export const casos: CaseStudy[] = [
  {
    slug: "econtia",
    title: "Econtia: facturación y contabilidad en la nube",
    client: "Producto propio de DAZZSOFT",
    sector: "Facturación y contabilidad",
    summary:
      "Plataforma propia de facturación electrónica y contabilidad en la nube, construida para simplificar la gestión financiera de pequeñas y medianas empresas.",
    image: "/images/projects/econtia-documentos.webp",
    externalLink: "https://www.econtia.com",
    challenge:
      "Muchas pymes gestionan su facturación y contabilidad en hojas de cálculo o sistemas desconectados, lo que dificulta tener información financiera confiable y al día.",
    solution:
      "Desarrollamos Econtia como un producto propio: una plataforma en la nube que unifica facturación electrónica, contabilidad y gestión comercial en un solo lugar, accesible desde cualquier dispositivo.",
    results: [
      "Facturación electrónica conforme a normativa, lista en minutos",
      "Información financiera centralizada y disponible en la nube",
      "Base de pymes usando la plataforma de forma recurrente",
    ],
    serviceSlugs: ["desarrollo-de-software-a-medida", "devops-cloud"],
  },
  {
    slug: "ci-systeem-cio",
    title: "Portal de clientes para gestión de cobranzas",
    client: "Centraal Inning Onderneming (Países Bajos)",
    sector: "Cobranzas",
    summary:
      "Portal de clientes para una empresa de cobranzas en Países Bajos: gestión extrajudicial y judicial de casos, acuerdos de pago y chat con el cliente.",
    image: "/images/projects/cfsb-mijn-dossiers.png",
    challenge:
      "La empresa necesitaba un portal propio donde sus clientes pudieran dar seguimiento a casos de cobranza, negociar acuerdos de pago y comunicarse directamente, reduciendo la carga del equipo de atención.",
    solution:
      "Construimos un portal web a medida con gestión de casos extrajudiciales y judiciales, generación de acuerdos de pago y un canal de chat integrado, conectado a los sistemas internos de la empresa.",
    results: [
      "Autogestión de casos y acuerdos de pago por parte del cliente final",
      "Reducción de la carga operativa del equipo de atención",
      "Comunicación centralizada dentro del mismo portal",
    ],
    testimonial: {
      quote:
        "El equipo de DAZZSOFT ha sido fundamental para el éxito de nuestra plataforma de cobranzas. Su enfoque ágil, comunicación efectiva y soporte continuo nos han permitido ofrecer un servicio excepcional a nuestros clientes.",
      author: "Wernery Sambo",
      role: "CEO, Centraal Inning Onderneming",
    },
    serviceSlugs: ["desarrollo-de-software-a-medida"],
  },
  {
    slug: "vsynergy-erp-edehsa",
    title: "Vsynergy ERP: gestión integral para EDEHSA",
    client: "EDEHSA S.A.",
    sector: "ERP & Finanzas",
    summary:
      "Solución ERP integral para la gestión empresarial, con módulos de finanzas, inventario y ventas.",
    image: "/images/projects/vsynergy.png",
    challenge:
      "EDEHSA necesitaba un sistema ERP adaptado a sus propios procesos de finanzas, inventario y ventas, en lugar de forzar su operación dentro de un producto genérico.",
    solution:
      "Diseñamos y desarrollamos Vsynergy, un ERP a medida con módulos de finanzas, inventario y ventas integrados, evolucionando junto a las necesidades del negocio con metodología Scrum.",
    results: [
      "Procesos de finanzas, inventario y ventas en una sola plataforma",
      "Reportes financieros más confiables y oportunos",
      "Relación continua de soporte y nuevas funcionalidades",
    ],
    testimonial: {
      quote:
        "Encontramos un aliado estratégico perfecto para nuestro ERP. Su metodología ágil, soporte constante y desarrollos a medida nos han permitido optimizar procesos y avanzar con total confianza.",
      author: "Sebastián Holzapfel",
      role: "Gerente Financiero, EDEHSA S.A.",
    },
    serviceSlugs: ["desarrollo-de-software-a-medida"],
  },
  {
    slug: "rpa-generali-ecuador",
    title: "Automatización RPA en Generali Ecuador",
    client: "Generali Ecuador",
    sector: "Seguros",
    summary:
      "Automatización de procesos repetitivos del área de aplicaciones mediante robots de software, liberando tiempo del equipo técnico.",
    challenge:
      "El equipo de aplicaciones dedicaba horas a tareas manuales y repetitivas entre distintos sistemas internos, lo que limitaba su capacidad para atender otras prioridades.",
    solution:
      "Implementamos automatizaciones RPA para los procesos más repetitivos, integradas con los sistemas internos del área, con acompañamiento continuo del equipo de DAZZSOFT.",
    results: [
      "Tareas repetitivas ejecutadas automáticamente",
      "Más tiempo del equipo técnico disponible para tareas de mayor valor",
      "Soporte y comunicación constante durante la implementación",
    ],
    testimonial: {
      quote:
        "La colaboración ha sido fundamental para optimizar nuestros procesos internos. Su enfoque especializado en RPA ha mejorado significativamente nuestra eficiencia operativa.",
      author: "Luis Tufiño",
      role: "Ingeniero de Datos y Automatización, Generali Ecuador",
    },
    serviceSlugs: ["automatizacion-rpa", "agentes-ia-para-empresas"],
  },
  {
    slug: "desarrollo-software-generali-ecuador",
    title:
      "Desarrollo de software a medida para el área de aplicaciones de Generali",
    client: "Generali Ecuador",
    sector: "Seguros",
    summary:
      "Soporte continuo en desarrollo de software a medida para el área de aplicaciones de Generali Ecuador, como parte de su proceso de transformación digital.",
    challenge:
      "El área de aplicaciones de Generali Ecuador necesitaba un equipo externo de desarrollo que pudiera integrarse a sus proyectos de transformación digital con agilidad y comunicación constante.",
    solution:
      "Nos integramos como equipo de apoyo al área de aplicaciones, desarrollando software a medida bajo metodología ágil (Scrum), con entregas frecuentes y comunicación constante con los equipos internos de Generali.",
    results: [
      "Apoyo continuo al área de aplicaciones en sus proyectos de desarrollo",
      "Comunicación constante y enfoque ágil en cada entrega",
      "Acompañamiento sostenido en el proceso de transformación digital de la compañía",
    ],
    testimonial: {
      quote:
        "Estamos encantados con el apoyo brindado al área de aplicaciones. La comunicación constante y el enfoque ágil del equipo marcaron la diferencia en el éxito de nuestros proyectos.",
      author: "Mercy Zambrano",
      role: "Jefe de Aplicaciones, Generali Ecuador",
    },
    serviceSlugs: ["desarrollo-de-software-a-medida"],
  },
  {
    slug: "devops-ecuare",
    title: "Modernización de infraestructura en Ecuare",
    client: "Ecuare",
    sector: "Control de accesos",
    summary:
      "Migración de servidores y despliegues con Docker para modernizar la infraestructura tecnológica de la empresa.",
    challenge:
      "Ecuare operaba sobre infraestructura difícil de escalar y con despliegues manuales, lo que generaba riesgo y lentitud frente a cambios en sus sistemas.",
    solution:
      "Llevamos adelante la migración de servidores, la contenerización de aplicaciones con Docker y la implementación de buenas prácticas de seguridad en despliegues.",
    results: [
      "Infraestructura contenerizada y más fácil de escalar",
      "Despliegues más rápidos y confiables",
      "Buenas prácticas de seguridad aplicadas en producción",
    ],
    testimonial: {
      quote:
        "Han sido un socio clave en nuestra transformación digital. Su experiencia en DevOps, migración de servidores y despliegues con Docker nos permitió modernizar completamente nuestra infraestructura tecnológica.",
      author: "Peter Celleri",
      role: "Jefe de TI, Ecuare",
    },
    serviceSlugs: ["devops-cloud"],
  },
];

export const getCaseBySlug = (slug: string) =>
  casos.find((c) => c.slug === slug);
