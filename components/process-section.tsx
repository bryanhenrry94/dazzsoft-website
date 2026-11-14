"use client";

import { Reveal, SectionHeading } from "@/components/ui/primitives";

const steps = [
  {
    title: "Descubrimiento",
    description: "Entendemos tu negocio, tus procesos y los objetivos que quieres alcanzar.",
  },
  {
    title: "Diseño",
    description: "Prototipamos la experiencia y la arquitectura antes de escribir código.",
  },
  {
    title: "Desarrollo ágil",
    description: "Sprints cortos con Scrum y entregas frecuentes que puedes probar.",
  },
  {
    title: "Pruebas y calidad",
    description: "Cada entrega pasa por pruebas para asegurar fiabilidad y rendimiento.",
  },
  {
    title: "Lanzamiento y soporte",
    description: "Desplegamos, monitoreamos y seguimos mejorando contigo.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          tone="primary-soft"
          title={
            <>
              De la idea a producción en <span className="grad">5 pasos</span>
            </>
          }
          description="Un proceso transparente: sabes en qué estamos trabajando y qué viene después."
        />

        <div className="relative">
          {/* Línea conectora */}
          <div className="absolute left-[23px] top-0 h-full w-px bg-gradient-to-b from-primary via-primary-soft to-transparent lg:left-0 lg:top-[23px] lg:h-px lg:w-full lg:bg-gradient-to-r" />

          <div role="list" className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1} role="listitem">
                <div className="relative flex gap-6 lg:flex-col lg:gap-0">
                  <div className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-primary-soft/50 bg-ink-900 font-mono text-sm font-bold text-primary-soft shadow-[0_0_24px_hsl(var(--primary-soft)/.35)]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="lg:mt-6">
                    <h3 className="font-display text-xl font-bold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{step.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
