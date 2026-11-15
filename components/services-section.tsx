"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Cloud, Code2, Sparkles, Workflow } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/primitives";
import { services, type Service } from "@/lib/data/services";
import { cn } from "@/lib/utils";

const FEATURED_SLUG = "desarrollo-de-software-a-medida";

const icons: Record<Service["icon"], typeof Code2> = {
  code: Code2,
  sparkles: Sparkles,
  bot: Bot,
  cloud: Cloud,
  workflow: Workflow,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Servicios"
          title={
            <>
              Todo lo que tu empresa necesita,{" "}
              <span className="grad">en un solo equipo</span>
            </>
          }
          description="Desarrollamos software a medida, implementamos inteligencia artificial, automatizamos procesos y gestionamos infraestructura cloud. Todo con un enfoque en resultados y eficiencia."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            const featured = s.slug === FEATURED_SLUG;
            return (
              <Reveal
                key={s.slug}
                delay={(i % 3) * 0.08}
                className={cn(featured && "sm:col-span-2")}
              >
                <Link
                  href={`/servicios/${s.slug}`}
                  className={cn(
                    "card card-hover group relative flex h-full w-full flex-col overflow-hidden p-7 text-left",
                    featured &&
                      "bg-gradient-to-br from-primary/15 via-ink-700/60 to-primary-soft/10 lg:p-10",
                  )}
                >
                  {featured && (
                    <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-soft/20 blur-3xl" />
                  )}
                  <div className="relative flex items-start justify-between">
                    <div
                      className={cn(
                        "grid place-items-center rounded-xl border border-primary/30 bg-ink-800 transition-colors group-hover:border-primary-soft/60",
                        featured ? "h-16 w-16" : "h-12 w-12",
                      )}
                    >
                      <Icon className={cn("text-primary-soft", featured ? "h-8 w-8" : "h-6 w-6")} />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-mist-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-soft" />
                  </div>

                  <h3
                    className={cn(
                      "relative mt-6 font-display font-bold",
                      featured ? "text-3xl lg:text-4xl" : "text-xl",
                    )}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={cn(
                      "relative mt-3 leading-relaxed text-mist",
                      featured ? "max-w-lg text-base lg:text-lg" : "text-sm",
                    )}
                  >
                    {s.summary}
                  </p>

                  <div className="relative mt-auto flex flex-wrap gap-2 pt-8">
                    {s.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-primary/25 bg-ink-900/60 px-3 py-1 font-mono text-xs text-mist-light"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            );
          })}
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
