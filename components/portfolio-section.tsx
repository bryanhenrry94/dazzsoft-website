"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/primitives";

type Project = {
  title: string;
  client: string;
  description: string;
  image: string;
  /** Solo proyectos públicos y en línea. Sin enlace = la tarjeta no es clicable. */
  link?: string;
  tag?: string;
};

const successCases: Project[] = [
  {
    title: "Econtia",
    client: "Producto propio",
    description:
      "Plataforma de facturación electrónica y contabilidad en la nube creada por DAZZSOFT para gestionar las finanzas de tu empresa.",
    image: "/images/projects/econtia-webapp.png",
    link: "https://econtia.com",
  },
  {
    title: "CI Systeem",
    client: "Centraal Inning Onderneming",
    description:
      "Portal de clientes para una empresa de cobranzas en Países Bajos: gestión extrajudicial y judicial de casos, acuerdos de pago y chat con el cliente.",
    image: "/images/projects/centraalinning.png",
    tag: "Plataforma web",
  },
  {
    title: "Sitio web corporativo CIO",
    client: "Centraal Inning Onderneming",
    description:
      "Sitio web corporativo de la empresa, con presentación de servicios, información y acceso al portal de clientes.",
    image: "/images/projects/portalci.png",
    tag: "Sitio web",
  },
  {
    title: "Vsynergy ERP",
    client: "EDEHSA S.A.",
    description:
      "Solución ERP integral para la gestión empresarial, con módulos de finanzas, inventario y ventas.",
    image: "/images/projects/vsynergy.png",
    tag: "ERP a medida",
  },
];

function ProjectCard({
  project,
  children,
}: {
  project: Project;
  children: ReactNode;
}) {
  const cls = "card group block h-full overflow-hidden";
  return project.link ? (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} card-hover`}
    >
      {children}
    </a>
  ) : (
    <div className={cls}>{children}</div>
  );
}

export function PortfolioSection() {
  return (
    <section id="portfolio" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Portafolio"
          title={
            <>
              Proyectos que ya están{" "}
              <span className="grad">generando resultados</span>
            </>
          }
          description="Ideas que transformamos en soluciones digitales exitosas."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {successCases.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <ProjectCard project={p}>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-primary/15">
                  <Image
                    src={p.image}
                    alt={`Proyecto ${p.title}`}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-primary-soft/40 bg-ink-900/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-primary-soft backdrop-blur">
                    {p.client}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-bold">
                      {p.title}
                    </h3>
                    {p.link ? (
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-mist-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-soft" />
                    ) : (
                      p.tag && (
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-mist-dim">
                          {p.tag}
                        </span>
                      )
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {p.description}
                  </p>
                </div>
              </ProjectCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
