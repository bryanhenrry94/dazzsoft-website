"use client";

import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/primitives";

const testimonials = [
  {
    name: "Mercy Zambrano",
    role: "Jefe de Aplicaciones, Generali Ecuador",
    content:
      "Estamos encantados con el apoyo brindado al área de aplicaciones. La comunicación constante y el enfoque ágil del equipo marcaron la diferencia en el éxito de nuestros proyectos.",
  },
  {
    name: "Johnny Anchundia",
    role: "CEO, Fundisel",
    content:
      "El equipo demostró un nivel excepcional de profesionalismo y expertise técnico. Entregaron nuestro sistema a tiempo y superaron todas nuestras expectativas.",
  },
  {
    name: "Sebastián Holzapfel",
    role: "Gerente Financiero, EDEHSA S.A.",
    content:
      "Encontramos un aliado estratégico perfecto para nuestro ERP. Su metodología ágil, soporte constante y desarrollos a medida nos han permitido optimizar procesos y avanzar con total confianza.",
  },
  {
    name: "Luis Tufiño",
    role: "Ingeniero de Datos y Automatización, Generali Ecuador",
    content:
      "La colaboración ha sido fundamental para optimizar nuestros procesos internos. Su enfoque especializado en RPA ha mejorado significativamente nuestra eficiencia operativa.",
  },
  {
    name: "Peter Celleri",
    role: "Jefe de TI, Ecuare",
    content:
      "Han sido un socio clave en nuestra transformación digital. Su experiencia en DevOps, migración de servidores y despliegues con Docker nos permitió modernizar completamente nuestra infraestructura tecnológica.",
  },
  {
    name: "Wernery Sambo",
    role: "CEO, Centraal Inning Onderneming",
    content:
      "El equipo de DAZZSOFT ha sido fundamental para el éxito de nuestra plataforma de cobranzas. Su enfoque ágil, comunicación efectiva y soporte continuo nos han permitido ofrecer un servicio excepcional a nuestros clientes.",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="card mx-3 flex w-[340px] shrink-0 flex-col p-6 md:w-[420px]">
      <Quote className="mb-4 h-7 w-7 text-primary/50" />
      <blockquote className="flex-1 text-sm leading-relaxed text-mist-light">
        “{t.content}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-primary/10 pt-5">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-grad text-sm font-bold text-ink-950">
          {initials(t.name)}
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">{t.name}</div>
          <div className="truncate text-xs text-mist">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}

export function TestimonialsSection() {
  const rowA = testimonials.slice(0, 3);
  const rowB = testimonials.slice(3);

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="px-6">
        <SectionHeading
          eyebrow="Testimonios"
          tone="primary-soft"
          title={
            <>
              Lo que dicen <span className="grad">nuestros clientes</span>
            </>
          }
        />
      </div>

      <div className="mask-fade-x space-y-6 hover:[&_.track]:[animation-play-state:paused]">
        {[
          { items: rowA, cls: "animate-marquee" },
          { items: rowB, cls: "animate-marquee-rev" },
        ].map(({ items, cls }, r) => (
          <div key={r} className="overflow-hidden">
            <div className={`track flex w-max items-stretch ${cls}`}>
              {[...items, ...items, ...items, ...items].map((t, i) => (
                <TestimonialCard key={`${t.name}-${i}`} t={t} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
