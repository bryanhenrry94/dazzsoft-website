"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/primitives";

const problems = [
  {
    title: "Procesos únicos que no encajan en software estándar",
    description:
      "Su operación tiene flujos de trabajo específicos que un producto genérico no contempla.",
  },
  {
    title: "Sistemas que no se hablan entre sí",
    description:
      "Ventas, facturación e inventario viven en herramientas distintas y generan trabajo duplicado.",
  },
  {
    title: "Tareas manuales repetitivas que consumen horas del equipo",
    description:
      "Digitación, conciliaciones y reportes que podrían correr solos con un robot RPA.",
  },
  {
    title: "Datos dispersos sin reportes claros",
    description:
      "La información existe, pero nadie la analiza a tiempo para tomar decisiones.",
  },
  {
    title: "Infraestructura que no escala con la operación",
    description:
      "Servidores propios difíciles de mantener y sin capacidad de crecer bajo demanda.",
  },
];

export function ProblemSection() {
  return (
    <section className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="El problema"
          title={
            <>
              Tu operación merece más que{" "}
              <span className="grad">parches tecnológicos</span>
            </>
          }
          description="Cinco situaciones que se repiten en las empresas que nos buscan. Si reconoce la suya, ya sabe por dónde empezar."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="card card-hover h-full p-7">
                <div className="h-1 w-10 rounded-full bg-brand-grad" />
                <h3 className="mt-6 text-balance font-display text-xl font-bold leading-snug">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.4} className="mt-12 flex justify-center">
          <Link
            href="/nosotros/metodologia"
            className="group inline-flex items-center gap-2 font-semibold text-primary-soft transition-colors hover:text-white"
          >
            Cómo abordamos cada proyecto, fase por fase
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
