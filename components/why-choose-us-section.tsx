"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Settings, Shield, TrendingUp, Zap } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const reasons = [
  {
    icon: Search,
    tab: "Estrategia",
    title: "Enfoque estratégico",
    description:
      "Analizamos cada proyecto en detalle para ofrecer soluciones alineadas con tus objetivos de negocio.",
    points: ["Análisis de procesos", "Definición de alcance claro", "Roadmap priorizado"],
  },
  {
    icon: Zap,
    tab: "Agilidad",
    title: "Ejecución ágil",
    description:
      "Desarrollamos con metodologías ágiles para entregar resultados rápidos y de alta calidad.",
    points: ["Sprints con Scrum", "Demos frecuentes", "Comunicación constante"],
  },
  {
    icon: Shield,
    tab: "Calidad",
    title: "Calidad garantizada",
    description:
      "Cada entrega pasa por estrictas pruebas para asegurar fiabilidad y rendimiento.",
    points: ["Pruebas en cada entrega", "Revisión de código", "Buenas prácticas de seguridad"],
  },
  {
    icon: Settings,
    tab: "Soporte",
    title: "Soporte continuo",
    description:
      "Acompañamos tu crecimiento con mantenimiento, seguridad y actualizaciones constantes.",
    points: ["Mantenimiento evolutivo", "Monitoreo", "Atención directa con el equipo"],
  },
  {
    icon: TrendingUp,
    tab: "Escala",
    title: "Crecimiento escalable",
    description:
      "Diseñamos soluciones que evolucionan contigo, optimizando cada recurso.",
    points: ["Arquitectura modular", "Infraestructura cloud", "Rendimiento optimizado"],
  },
];

export function WhyChooseUsSection() {
  const [active, setActive] = useState(0);
  const current = reasons[active];

  return (
    <section id="reasons" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="¿Por qué elegirnos?"
          title={
            <>
              Un socio tecnológico, <span className="grad">no solo un proveedor</span>
            </>
          }
          description="Las razones por las que nuestros clientes siguen trabajando con nosotros."
        />

        <Reveal>
          <div
            role="tablist"
            aria-label="Razones para elegirnos"
            className="mx-auto mb-8 flex max-w-full gap-2 overflow-x-auto rounded-full border border-primary/15 bg-ink-700/40 p-1.5 md:w-fit"
          >
            {reasons.map((r, i) => (
              <button
                key={r.tab}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={cn(
                  "relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                  active === i ? "text-ink-950" : "text-mist hover:text-white"
                )}
              >
                {active === i && (
                  <motion.span
                    layoutId="why-pill"
                    className="absolute inset-0 rounded-full bg-brand-grad"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{r.tab}</span>
              </button>
            ))}
          </div>

          <div className="card overflow-hidden p-8 md:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary-soft/15 blur-3xl" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.tab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                role="tabpanel"
                className="relative grid items-center gap-10 md:grid-cols-[auto_1fr_1fr]"
              >
                <div className="grid h-24 w-24 place-items-center rounded-3xl bg-brand-grad shadow-[0_0_60px_hsl(var(--primary-soft)/.4)]">
                  <current.icon className="h-11 w-11 text-ink-950" />
                </div>
                <div>
                  <h3 className="font-display text-3xl font-bold">{current.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{current.description}</p>
                </div>
                <ul className="space-y-3">
                  {current.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-3 rounded-xl border border-primary/15 bg-ink-900/50 px-4 py-3 text-sm"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-soft shadow-[0_0_8px_hsl(var(--primary-soft))]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
