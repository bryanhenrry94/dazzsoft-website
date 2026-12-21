export type Solucion = {
  slug: string;
  icon: "building" | "receipt" | "headset" | "bot" | "code";
  title: string;
  summary: string;
  description: string;
  idealFor: string[];
  serviceSlugs: string[];
  caseSlug?: string;
  /** Si está definido, la tarjeta enlaza directo aquí en vez de a /soluciones/[slug]. */
  href?: string;
};

export const soluciones: Solucion[] = [
  {
    slug: "erp-gestion-empresarial",
    icon: "building",
    title: "ERP y gestión empresarial",
    summary:
      "Un sistema a medida para unificar finanzas, inventario y ventas en una sola plataforma.",
    description:
      "Para empresas que han crecido más rápido que sus herramientas: hojas de cálculo que ya no alcanzan, o sistemas que no conversan entre sí. Construimos un ERP adaptado a tus procesos reales de finanzas, inventario y ventas.",
    idealFor: [
      "Empresas con operaciones de inventario, ventas o finanzas en herramientas separadas",
      "Negocios que necesitan reportes financieros confiables y oportunos",
      "Organizaciones que planean crecer y necesitan un sistema que escale con ellas",
    ],
    serviceSlugs: ["desarrollo-de-software-a-medida"],
    caseSlug: "vsynergy-erp-edehsa",
  },
  {
    slug: "cobranza-y-atencion-al-cliente",
    icon: "headset",
    title: "Cobranza y atención al cliente",
    summary:
      "Portales donde tus clientes gestionan casos, pagos y comunicación sin depender de una llamada.",
    description:
      "Diseñamos portales de autogestión para procesos de cobranza y atención al cliente: seguimiento de casos, acuerdos de pago y canales de comunicación directa, reduciendo la carga operativa de tu equipo.",
    idealFor: [
      "Empresas de cobranza con alto volumen de casos activos",
      "Negocios que buscan reducir la dependencia de llamadas y correos manuales",
      "Equipos de atención que necesitan trazabilidad de cada caso",
    ],
    serviceSlugs: ["desarrollo-de-software-a-medida", "agentes-ia-para-empresas"],
    caseSlug: "ci-systeem-cio",
  },
  {
    slug: "automatizacion-de-procesos",
    icon: "bot",
    title: "Automatización de procesos",
    summary:
      "Robots y agentes que ejecutan tareas repetitivas para que tu equipo se enfoque en lo importante.",
    description:
      "Combinamos RPA e inteligencia artificial para automatizar tareas repetitivas entre sistemas: digitación, conciliaciones, generación de reportes y respuestas a consultas frecuentes.",
    idealFor: [
      "Equipos que pierden horas en tareas manuales y repetitivas",
      "Procesos que dependen de copiar información entre sistemas desconectados",
      "Empresas que buscan escalar operaciones sin escalar personal",
    ],
    serviceSlugs: ["automatizacion-rpa", "agentes-ia-para-empresas", "implementacion-de-ia"],
    caseSlug: "rpa-generali-ecuador",
  },
  {
    slug: "facturacion-y-contabilidad",
    icon: "receipt",
    title: "Facturación y contabilidad",
    summary:
      "Factura electrónica y contabilidad en la nube con Econtia, nuestro propio producto.",
    description:
      "Para pymes que necesitan emitir comprobantes electrónicos y llevar su contabilidad al día sin depender de hojas de cálculo. Econtia centraliza esta gestión en una sola plataforma en la nube.",
    idealFor: [
      "Pymes que necesitan facturación electrónica conforme a normativa",
      "Negocios que quieren su información financiera centralizada y accesible",
      "Empresas que buscan dejar atrás procesos contables manuales",
    ],
    serviceSlugs: ["desarrollo-de-software-a-medida"],
    caseSlug: "econtia",
    href: "/econtia",
  },
  {
    slug: "api-facturacion-electronica",
    icon: "code",
    title: "API de facturación electrónica",
    summary:
      "Emite comprobantes del SRI desde tu propio sistema enviando un JSON, con Efirmex.",
    description:
      "Para ERP, SaaS y puntos de venta que necesitan facturar electrónicamente sin construir la integración con el SRI. Con Efirmex, tu sistema envía los datos en JSON y la API genera el XML, lo firma, lo autoriza con el SRI y entrega el RIDE a tu cliente.",
    idealFor: [
      "Empresas de software que quieren ofrecer facturación electrónica en su producto",
      "ERP y puntos de venta propios que deben emitir comprobantes del SRI",
      "Equipos que no quieren mantener XML, firmas ni reintentos contra el SRI",
    ],
    serviceSlugs: ["desarrollo-de-software-a-medida"],
    href: "/efirmex",
  },
];

export const getSolucionBySlug = (slug: string) => soluciones.find((s) => s.slug === slug);
