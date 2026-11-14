"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const clients = [
  { name: "Generali", logo: "/images/customers/cliente1.png" },
  { name: "Edehsa", logo: "/images/customers/cliente2.png" },
  { name: "Fundisel", logo: "/images/customers/cliente3.png" },
  { name: "Medistep", logo: "/images/customers/cliente4.png" },
  { name: "Comunica Digital", logo: "/images/customers/cliente5.png" },
  { name: "CIO", logo: "/images/customers/cliente6.png" },
  { name: "Centrallinning", logo: "/images/customers/cliente7.png" },
  { name: "Ecuare", logo: "/images/customers/cliente8.png" },
];

const industries = [
  "Seguros",
  "ERP & Finanzas",
  "Cobranzas",
  "Fundaciones",
  "Salud",
  "Control de accesos",
  "Marketing digital",
  "Facturación electrónica",
];

export function ClientsSection() {
  return (
    <section className="relative border-y border-primary/15 bg-ink-950/60 py-10">
      <p className="mb-7 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-mist-dim">
        Empresas que confían en nosotros
      </p>

      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...clients, ...clients].map((client, index) => (
            <div
              key={index}
              className="group mx-3 flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-ink-700/40 px-5 transition-colors hover:border-primary-soft/40"
            >
              <Image
                src={client.logo}
                alt={`${client.name} logo`}
                width={120}
                height={50}
                className="h-11 w-auto max-w-full object-contain opacity-70 brightness-0 invert transition-all duration-300 group-hover:opacity-100 group-hover:brightness-100 group-hover:invert-0"
                loading="eager"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mask-fade-x mt-6 overflow-hidden">
        <div className="flex w-max animate-marquee-rev">
          {[...industries, ...industries, ...industries, ...industries].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-6 px-3 font-mono text-xs uppercase tracking-[0.2em] text-mist"
            >
              {item}
              <span className="text-primary">✦</span>
            </span>
          ))}
        </div>
      </div>

      <Link
        href="/soluciones"
        className="group mt-7 flex items-center justify-center gap-2 text-sm font-medium text-mist transition-colors hover:text-white"
      >
        Ver soluciones por sector
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </Link>
    </section>
  );
}
