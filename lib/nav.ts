import { services } from "@/lib/data/services";

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const navItems: NavItem[] = [
  {
    label: "Productos",
    href: "/productos",
    children: [
      { label: "Todos los productos", href: "/productos" },
      { label: "Econtia · Facturación y contabilidad", href: "/econtia" },
      { label: "Efirmex · API de facturación electrónica", href: "/efirmex" },
      { label: "AI Office · Oficina virtual de agentes de IA", href: "/ai-office" },
    ],
  },
  {
    label: "Servicios",
    href: "/servicios",
    children: services.map((s) => ({ label: s.title, href: `/servicios/${s.slug}` })),
  },
  { label: "Soluciones", href: "/soluciones" },
  { label: "Casos de éxito", href: "/casos-de-exito" },
  { label: "Blog", href: "/blog" },
  {
    label: "Nosotros",
    href: "/nosotros",
    children: [
      { label: "Sobre Dazzsoft", href: "/nosotros/sobre-dazzsoft" },
      { label: "Metodología", href: "/nosotros/metodologia" },
      { label: "Alianzas tecnológicas", href: "/nosotros/alianzas-tecnologicas" },
      { label: "Tecnologías", href: "/nosotros/tecnologias" },
    ],
  },
];
