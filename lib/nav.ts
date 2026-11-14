export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const navItems: NavItem[] = [
  { label: "Econtia", href: "/econtia" },
  {
    label: "Servicios",
    href: "/servicios",
    children: [
      { label: "Desarrollo de software a medida", href: "/servicios/desarrollo-de-software-a-medida" },
      { label: "Implementación de IA", href: "/servicios/implementacion-de-ia" },
      { label: "Agentes IA para empresas", href: "/servicios/agentes-ia-para-empresas" },
      { label: "DevOps & Cloud", href: "/servicios/devops-cloud" },
      { label: "Automatización RPA", href: "/servicios/automatizacion-rpa" },
    ],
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
