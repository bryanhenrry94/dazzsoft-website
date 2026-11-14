"use client";

import Image from "next/image";
import { ArrowUpRight, BarChart3, Cloud, FileCheck2 } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/ui/primitives";

const features = [
  {
    icon: FileCheck2,
    title: "Facturación electrónica",
    description: "Emite comprobantes en segundos, sin complicaciones.",
  },
  {
    icon: Cloud,
    title: "Contabilidad en la nube",
    description: "Accede a tu información financiera desde cualquier lugar.",
  },
  {
    icon: BarChart3,
    title: "Gestión empresarial",
    description: "Optimiza tus operaciones comerciales en una sola plataforma.",
  },
];

export function EcontiaSection() {
  return (
    <section id="econtia" className="relative overflow-hidden px-6 py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[100px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <Eyebrow tone="primary-soft">Producto propio</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
            Conoce <span className="grad">Econtia</span>: facturación y
            contabilidad sin fricción
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-mist">
            La plataforma de gestión empresarial creada por DAZZSOFT para
            simplificar la gestión financiera de tu empresa.
          </p>

          <ul className="mt-10 space-y-5">
            {features.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-primary-soft/30 bg-primary-soft/10">
                  <Icon className="h-5 w-5 text-primary-soft" />
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="text-sm text-mist">{description}</p>
                </div>
              </li>
            ))}
          </ul>

          <a
            href="https://www.econtia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-grad group mt-10"
          >
            Conocer Econtia
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-brand-grad opacity-20 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-ink-800 shadow-2xl">
            <div className="flex items-center gap-2 border-b border-primary/15 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 flex-1 truncate rounded-md bg-ink-900 px-3 py-1 font-mono text-xs text-mist">
                app.econtia.com
              </span>
            </div>
            <Image
              src="/images/projects/econtia-webapp.png"
              alt="Panel de la aplicación Econtia"
              width={1200}
              height={750}
              className="h-auto w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
