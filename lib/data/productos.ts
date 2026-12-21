export type Producto = {
  slug: "econtia" | "efirmex";
  name: string;
  tagline: string;
  description: string;
  audience: string;
  features: string[];
  href: string;
  externalUrl: string;
  externalLabel: string;
};

export const productos: Producto[] = [
  {
    slug: "econtia",
    name: "Econtia",
    tagline: "Facturación y contabilidad en la nube",
    description:
      "La plataforma de gestión empresarial para pymes: facturación electrónica, contabilidad, inventario, cobros y reportes en un solo sistema.",
    audience:
      "Para empresas que necesitan un sistema completo para gestionar su negocio.",
    features: [
      "Facturación electrónica lista para usar",
      "Contabilidad, bancos e inventario",
      "Reportes financieros en tiempo real",
    ],
    href: "/econtia",
    externalUrl: "https://www.econtia.com",
    externalLabel: "econtia.com",
  },
  {
    slug: "efirmex",
    name: "Efirmex",
    tagline: "API de facturación electrónica",
    description:
      "Envías un JSON y Efirmex genera el XML, lo firma, lo autoriza con el SRI y entrega el RIDE a tu cliente. Para integrar en tu ERP, SaaS o punto de venta.",
    audience:
      "Para equipos que ya tienen su sistema y quieren emitir comprobantes desde él.",
    features: [
      "API REST con JSON, sin armar XML",
      "Firma XAdES-BES y autorización con el SRI",
      "6 tipos de comprobantes y webhooks",
    ],
    href: "/efirmex",
    externalUrl: "https://efirmex.com",
    externalLabel: "efirmex.com",
  },
];
