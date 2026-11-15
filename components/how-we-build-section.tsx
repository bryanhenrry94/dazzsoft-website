"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  Database,
  Globe,
  Layers,
  Package,
  Server,
  Workflow,
} from "lucide-react";
import { Eyebrow, Reveal } from "@/components/ui/primitives";
import { site } from "@/lib/site";

const metrics = [
  { label: "Entregas", value: "2 sem", description: "funcionales, con demo a su equipo" },
  { label: "Semanas", value: "8-12", description: "hasta el MVP en producción" },
  { label: "Código fuente", value: "100%", description: "propiedad de su empresa" },
  { label: "Soporte", value: "24/7", description: `equipo propio en ${site.city.split(",")[0]}` },
];

const stack = [
  { icon: Code2, label: "Next.js", category: "Frontend" },
  { icon: Server, label: "Node.js", category: "Backend" },
  { icon: Globe, label: "APIs REST", category: "Integraciones" },
  { icon: Database, label: "PostgreSQL / SQL Server", category: "Base de datos" },
  { icon: Cloud, label: "AWS", category: "Cloud" },
  { icon: Package, label: "Docker", category: "Contenedores" },
  { icon: Workflow, label: "CI/CD", category: "Despliegues" },
  { icon: Bot, label: "APIs de modelos de lenguaje", category: "IA" },
];

export function HowWeBuildSection() {
  return (
    <section className="relative px-6 py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,hsl(var(--primary-soft)/.12),transparent_65%)]" />

      <div className="relative mx-auto max-w-5xl">
        <Reveal className="mb-14 flex flex-col items-center gap-5 text-center">
          <Eyebrow tone="primary-soft">
            <Layers className="h-3.5 w-3.5" />
            Cómo construimos
          </Eyebrow>
          <h2 className="max-w-3xl text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
            Ingeniería propia sobre un{" "}
            <span className="grad">stack que opera en producción</span>
          </h2>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-mist">
            Desarrollamos en Next.js, Node.js y APIs REST, desplegamos en AWS con
            Docker y CI/CD, e integramos modelos de lenguaje en los sistemas que
            su empresa ya usa.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 divide-y divide-primary/15 rounded-2xl border border-primary/15 bg-ink-700/40 backdrop-blur sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
            {metrics.map((m) => (
              <div key={m.label} className="p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist-dim">
                  {m.label}
                </div>
                <div className="mt-2 font-display text-3xl font-bold md:text-4xl">
                  <span className="grad">{m.value}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-mist md:text-sm">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.18} className="mt-10 flex flex-wrap justify-center gap-3">
          {stack.map(({ icon: Icon, label, category }) => (
            <div key={label} className="chip whitespace-nowrap">
              <Icon className="h-4 w-4 text-primary-soft" />
              {label}
              <span className="font-mono text-[10px] font-normal uppercase tracking-[0.1em] text-mist-dim">
                {category}
              </span>
            </div>
          ))}
        </Reveal>

        <Reveal
          delay={0.24}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link href="/nosotros/metodologia" className="btn-grad group">
            Ver cómo trabajamos
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/casos-de-exito" className="btn-ghost">
            Ver casos de éxito
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.3} className="mt-10 text-center text-sm text-mist-dim">
          Stack validado en proyectos reales en producción.{" "}
          <Link
            href="/nosotros/alianzas-tecnologicas"
            className="font-semibold text-primary-soft transition-colors hover:text-white"
          >
            Conocer las alianzas
          </Link>{" "}
          o{" "}
          <Link
            href="/nosotros/tecnologias"
            className="font-semibold text-primary-soft transition-colors hover:text-white"
          >
            ver el stack completo
          </Link>
          .
        </Reveal>
      </div>
    </section>
  );
}
