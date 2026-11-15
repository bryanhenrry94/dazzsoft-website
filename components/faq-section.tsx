"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

// Respuestas generales: ajusta los textos a tus condiciones comerciales.
const faqs = [
  {
    q: "¿Cuánto cuesta desarrollar un software a medida?",
    a: "Depende del alcance, las integraciones y la complejidad. Tras una primera reunión de descubrimiento te enviamos una propuesta con alcance, tiempos y costo detallados, sin compromiso.",
  },
  {
    q: "¿Cuánto tiempo toma un proyecto?",
    a: "Trabajamos en sprints de 2 semanas con entregas funcionales desde el inicio, y la mayoría de proyectos llega a un MVP en producción entre 8 y 12 semanas. El alcance y el calendario final se definen en la propuesta.",
  },
  {
    q: "¿De quién es el código fuente al terminar el proyecto?",
    a: "Suyo. El código fuente y la documentación del sistema le pertenecen a su empresa desde la entrega, para que no dependa de nosotros para seguir operando o cambiar de proveedor en el futuro.",
  },
  {
    q: "¿Qué tecnologías utilizan?",
    a: "Elegimos la tecnología según tu caso: aplicaciones web modernas, APIs, bases de datos, contenedores Docker, servicios cloud y herramientas de automatización RPA.",
  },
  {
    q: "¿También implementan inteligencia artificial?",
    a: "Sí. Integramos modelos de lenguaje en los sistemas que ya usas —búsqueda semántica, clasificación de documentos, respuestas automáticas— y construimos agentes capaces de ejecutar tareas completas conectados a tu información real, no solo responder preguntas.",
  },
  {
    q: "¿Cómo funciona la automatización RPA?",
    a: "Mapeamos la tarea manual junto a tu equipo, construimos un robot que la replica y lo corremos en paralelo al proceso actual hasta confirmar que los resultados coinciden, antes de ponerlo en producción.",
  },
  {
    q: "¿Ofrecen soporte después del lanzamiento?",
    a: "Sí. Acompañamos tu crecimiento con mantenimiento, actualizaciones, monitoreo y mejoras continuas.",
  },
  {
    q: "¿Pueden mejorar un sistema que ya tengo?",
    a: "Claro. Analizamos tu sistema actual y proponemos un plan para modernizarlo, integrarlo con otras herramientas o migrarlo a una nueva infraestructura.",
  },
  {
    q: "¿Trabajan con empresas fuera de Guayaquil?",
    a: "Sí. Nuestro equipo trabaja de forma remota con reuniones periódicas, por lo que podemos colaborar con empresas en cualquier ciudad.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Lo que sueles <span className="grad">preguntarnos</span>
            </>
          }
        />

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div
                  className={cn(
                    "card overflow-hidden",
                    isOpen && "border-primary-soft/40 shadow-[0_0_40px_-15px_hsl(var(--primary-soft)/.5)]"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="font-semibold md:text-lg">{f.q}</span>
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                        isOpen
                          ? "rotate-45 border-transparent bg-brand-grad text-ink-950"
                          : "border-primary/30 text-primary-soft"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="px-6 pb-6 leading-relaxed text-mist">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
