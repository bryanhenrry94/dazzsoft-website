"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Cloud,
  Code2,
  Globe,
  Palette,
  Receipt,
  Zap,
} from "lucide-react";
import { Reveal } from "@/components/ui/primitives";

const nodes = [
  { icon: Code2, label: "Software a medida" },
  { icon: Globe, label: "Desarrollo web" },
  { icon: Bot, label: "RPA" },
  { icon: Palette, label: "UI/UX" },
  { icon: Cloud, label: "DevOps" },
  { icon: Zap, label: "Consultoría" },
  { icon: Receipt, label: "Econtia" },
];

// Posiciones en un círculo (porcentaje del contenedor)
const RADIUS = 40;
const positioned = nodes.map((n, i) => {
  const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
  return {
    ...n,
    x: 50 + Math.cos(angle) * RADIUS,
    y: 50 + Math.sin(angle) * RADIUS,
  };
});

export function SolutionNetworkSection() {
  return (
    <section className="relative overflow-hidden px-6 py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(var(--primary-soft)/.14),transparent_60%)]" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-6 text-center">
          <p className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Todo eso, resuelto por <span className="grad">un solo equipo</span>{" "}
            <span className="inline-block animate-floaty text-primary-soft">↓</span>
          </p>
        </Reveal>

        {/* Red de nodos — escritorio/tablet */}
        <Reveal className="relative mx-auto hidden aspect-square max-w-[620px] sm:block" delay={0.1}>
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="net-line" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" style={{ stopColor: "hsl(var(--primary))" }} />
                <stop offset="100%" style={{ stopColor: "hsl(var(--primary-soft))" }} />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r={RADIUS} fill="none" style={{ stroke: "hsl(var(--primary)/.12)" }} strokeWidth="0.25" />
            <circle cx="50" cy="50" r={RADIUS * 0.55} fill="none" style={{ stroke: "hsl(var(--primary)/.08)" }} strokeWidth="0.25" />
            {positioned.map((n) => (
              <line
                key={n.label}
                x1="50"
                y1="50"
                x2={n.x}
                y2={n.y}
                stroke="url(#net-line)"
                strokeWidth="0.3"
                strokeDasharray="1.5 1.5"
                className="animate-dash"
                opacity="0.7"
              />
            ))}
          </svg>

          {/* Nodo central */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative grid h-32 w-32 place-items-center rounded-3xl border border-primary-soft/40 bg-ink-800 shadow-[0_0_80px_hsl(var(--primary-soft)/.35)]">
              <div className="absolute inset-0 animate-pulseGlow rounded-3xl bg-brand-grad opacity-20 blur-xl" />
              <div className="relative text-center">
                <div className="mx-auto mb-2 grid h-11 w-11 place-items-center rounded-xl bg-brand-grad font-display text-xl font-bold text-ink-950">
                  D
                </div>
                <span className="font-display text-xs font-bold tracking-[0.15em]">DAZZSOFT</span>
              </div>
            </div>
          </div>

          {positioned.map(({ icon: Icon, label, x, y }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.07, type: "spring", stiffness: 200, damping: 15 }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <div className="chip whitespace-nowrap transition-colors hover:border-primary-soft/60">
                <Icon className="h-4 w-4 text-primary-soft" />
                {label}
              </div>
            </motion.div>
          ))}
        </Reveal>

        {/* Versión móvil */}
        <div className="mt-10 flex flex-wrap justify-center gap-3 sm:hidden">
          {nodes.map(({ icon: Icon, label }) => (
            <div key={label} className="chip">
              <Icon className="h-4 w-4 text-primary-soft" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
