"use client";

import { Reveal, SectionHeading } from "@/components/ui/primitives";

const problems = [
  {
    title: "Procesos manuales",
    description:
      "Tu equipo pierde horas copiando datos entre hojas de cálculo, correos y sistemas.",
  },
  {
    title: "Sistemas desconectados",
    description:
      "Ventas, facturación y contabilidad viven en herramientas que no se hablan entre sí.",
  },
  {
    title: "Software que no escala",
    description:
      "Soluciones genéricas que se quedan cortas cuando tu operación crece.",
  },
  {
    title: "Sin soporte real",
    description:
      "Cuando algo falla, nadie responde y el negocio se detiene.",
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
          description="Así se ve el día a día de muchas empresas antes de trabajar con nosotros."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="card card-hover group h-full overflow-hidden p-7">
                <span className="font-display text-6xl font-bold leading-none text-transparent [-webkit-text-stroke:1px_hsl(var(--primary)/.5)] transition-colors duration-300 group-hover:text-primary/20">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{p.description}</p>
                <div className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-brand-grad transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
