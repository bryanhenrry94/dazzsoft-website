"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bot, Cloud, Code2, MapPin, Palette } from "lucide-react";
import { site } from "@/lib/site";
import { GlowBackdrop, scrollToId } from "@/components/ui/primitives";

const words = ["automatiza", "ordena", "hace crecer", "digitaliza"];

// Solo cifras verificables. Si defines site.foundedYear se muestran los años de experiencia.
const years = site.foundedYear ? new Date().getFullYear() - Number(site.foundedYear) : 0;
const stats = [
  { value: "8+", label: "Empresas atendidas" },
  { value: "7", label: "Especialistas técnicos" },
  years > 0
    ? { value: `${years}+`, label: "Años de experiencia" }
    : { value: "1", label: "Producto propio: Econtia" },
];

const floating = [
  { icon: Code2, label: "Software a medida", className: "left-[4%] top-[26%]", delay: 0 },
  { icon: Bot, label: "Automatización RPA", className: "right-[5%] top-[22%]", delay: 1.2 },
  { icon: Palette, label: "Diseño UI/UX", className: "left-[7%] bottom-[20%]", delay: 2.1 },
  { icon: Cloud, label: "DevOps & Cloud", className: "right-[8%] bottom-[24%]", delay: 0.6 },
];

export function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-20 pt-36 text-center"
    >
      <GlowBackdrop />

      {/* Chips flotantes (solo escritorio) */}
      {floating.map(({ icon: Icon, label, className, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 + delay * 0.2, duration: 0.6 }}
          className={`absolute hidden xl:block ${className}`}
        >
          <div className="chip animate-floaty shadow-[0_10px_40px_-10px_hsl(var(--primary)/.45)]" style={{ animationDelay: `${delay}s` }}>
            <Icon className="h-4 w-4 text-primary-soft" />
            {label}
          </div>
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-ink-700/70 px-4 py-2 backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-soft opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-soft" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist-light">
            Desarrollo de software
          </span>
          <span className="h-3 w-px bg-mist-dim" />
          <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-mist-light">
            <MapPin className="h-3 w-3 text-primary-soft" />
            Guayaquil, Ecuador
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-balance font-display text-[clamp(2.5rem,6.5vw,5.4rem)] font-bold leading-[0.98] tracking-tight"
        >
          Software a medida que
          <br />
          <motion.span
            layout
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-[1.1em] justify-center overflow-hidden align-bottom sm:inline-flex"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={words[index]}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="grad pb-2"
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </motion.span>{" "}
          tu empresa.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-mist md:text-xl"
        >
          Creamos sistemas web, ERPs y automatizaciones RPA para empresas que
          quieren dejar atrás el Excel y los procesos manuales. Trabajamos con
          clientes en Ecuador y el exterior.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <button type="button" className="btn-grad group" onClick={() => scrollToId("contact")}>
            Cotizar mi proyecto
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button type="button" className="btn-ghost" onClick={() => scrollToId("services")}>
            Ver servicios
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-16 grid w-full max-w-2xl grid-cols-3 divide-x divide-primary/15 rounded-2xl border border-primary/15 bg-ink-700/40 py-5 backdrop-blur"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="px-3">
              <div className="flex items-center justify-center gap-1 font-display text-3xl font-bold md:text-4xl">
                <span className="grad">{stat.value}</span>
              </div>
              <div className="mt-1 text-xs text-mist md:text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="mt-14 animate-blink font-mono text-[11px] uppercase tracking-[0.25em] text-mist-dim">
          Desliza para descubrir ▼
        </div>
      </div>
    </header>
  );
}
