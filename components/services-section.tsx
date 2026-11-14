"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Cloud, Code2, Globe, Palette, Zap } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Code2,
    title: "Desarrollo de software a medida",
    description:
      "Sistemas construidos alrededor de tus procesos: ERPs, plataformas de cobranza, portales y herramientas internas que se adaptan a tu negocio, no al revés.",
    tags: ["Next.js", "Node", "APIs", "Bases de datos"],
    featured: true,
  },
  {
    icon: Bot,
    title: "Automatización RPA",
    description:
      "Robots que ejecutan tareas repetitivas 24/7 para que tu equipo se enfoque en lo importante.",
  },
  {
    icon: Globe,
    title: "Desarrollo web",
    description:
      "Sitios y aplicaciones web modernas, rápidas, responsivas y optimizadas para SEO.",
  },
  {
    icon: Palette,
    title: "Diseño UI/UX",
    description:
      "Interfaces intuitivas y experiencias que conectan con tus usuarios desde el primer clic.",
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    description:
      "Migración de servidores, contenedores Docker, despliegues automatizados y buenas prácticas de seguridad, con infraestructura en AWS.",
    tags: ["AWS", "Docker", "CI/CD"],
  },
  {
    icon: Zap,
    title: "Consultoría tecnológica",
    description:
      "Asesoría en transformación digital y arquitectura de software para decidir con claridad.",
    wide: true,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Servicios"
          title={
            <>
              Todo lo que tu empresa necesita, <span className="grad">en un solo equipo</span>
            </>
          }
          description="Desde la idea hasta producción: diseñamos, desarrollamos, desplegamos y acompañamos tu crecimiento."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 3) * 0.08}
              className={cn(s.featured && "md:col-span-2 lg:row-span-2", s.wide && "md:col-span-2 lg:col-span-1")}
            >
              <Link
                href="/contacto"
                className={cn(
                  "card card-hover group flex h-full w-full flex-col overflow-hidden p-7 text-left",
                  s.featured && "bg-gradient-to-br from-primary/15 via-ink-700/60 to-primary-soft/10 lg:p-10"
                )}
              >
                {s.featured && (
                  <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-soft/20 blur-3xl" />
                )}
                <div className="relative flex items-start justify-between">
                  <div
                    className={cn(
                      "grid place-items-center rounded-xl border border-primary/30 bg-ink-800 transition-colors group-hover:border-primary-soft/60",
                      s.featured ? "h-16 w-16" : "h-12 w-12"
                    )}
                  >
                    <s.icon className={cn("text-primary-soft", s.featured ? "h-8 w-8" : "h-6 w-6")} />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-mist-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-soft" />
                </div>

                <h3
                  className={cn(
                    "relative mt-6 font-display font-bold",
                    s.featured ? "text-3xl lg:text-4xl" : "text-xl"
                  )}
                >
                  {s.title}
                </h3>
                <p
                  className={cn(
                    "relative mt-3 leading-relaxed text-mist",
                    s.featured ? "max-w-lg text-base lg:text-lg" : "text-sm"
                  )}
                >
                  {s.description}
                </p>

                {s.tags && (
                  <div className="relative mt-auto flex flex-wrap gap-2 pt-8">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-primary/25 bg-ink-900/60 px-3 py-1 font-mono text-xs text-mist-light"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <Link href="/servicios" className="btn-ghost group">
            Ver todos los servicios
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
