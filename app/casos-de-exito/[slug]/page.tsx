import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Quote } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";
import { casos, getCaseBySlug } from "@/lib/data/casos";
import { getServiceBySlug } from "@/lib/data/services";

export function generateStaticParams() {
  return casos.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caso = getCaseBySlug(slug);
  if (!caso) return {};
  return {
    title: `${caso.title} | DAZZSOFT`,
    description: caso.summary,
  };
}

export default async function CasoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caso = getCaseBySlug(slug);
  if (!caso) notFound();

  const initials = caso.testimonial
    ? caso.testimonial.author
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "";

  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Casos de éxito", href: "/casos-de-exito" },
          { label: caso.title },
        ]}
        eyebrow={caso.sector}
        title={caso.title}
        description={caso.client}
      />

      <section className="relative px-6 pb-24 lg:pb-32">
        <div className="mx-auto max-w-4xl">
          {caso.image && (
            <Reveal className="relative overflow-hidden rounded-2xl border border-primary/15 bg-ink-800 shadow-2xl">
              <Image
                src={caso.image}
                alt={`Captura del proyecto ${caso.title}`}
                width={1200}
                height={750}
                className="h-auto w-full object-cover"
              />
            </Reveal>
          )}

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <Reveal delay={0.05}>
              <h2 className="font-display text-xl font-bold">El reto</h2>
              <p className="mt-3 leading-relaxed text-mist">{caso.challenge}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-xl font-bold">La solución</h2>
              <p className="mt-3 leading-relaxed text-mist">{caso.solution}</p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="mt-14">
            <h2 className="font-display text-xl font-bold">Resultados</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {caso.results.map((r) => (
                <li
                  key={r}
                  className="flex items-start gap-3 rounded-xl border border-primary/15 bg-ink-900/50 px-4 py-3 text-sm leading-relaxed"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-soft" />
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>

          {caso.testimonial && (
            <Reveal delay={0.2} className="mt-14">
              <figure className="card p-7">
                <Quote className="mb-4 h-7 w-7 text-primary/50" />
                <blockquote className="text-sm leading-relaxed text-mist-light md:text-base">
                  “{caso.testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-primary/10 pt-5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-grad text-sm font-bold text-ink-950">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{caso.testimonial.author}</div>
                    <div className="truncate text-xs text-mist">{caso.testimonial.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          )}

          <Reveal delay={0.25} className="mt-14">
            <h2 className="font-display text-xl font-bold">Servicios aplicados</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {caso.serviceSlugs.map((serviceSlug) => {
                const service = getServiceBySlug(serviceSlug);
                if (!service) return null;
                return (
                  <Link key={serviceSlug} href={`/servicios/${serviceSlug}`} className="chip transition-colors hover:border-primary-soft/60">
                    {service.title}
                  </Link>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.3} className="mt-16 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center">
            {caso.externalLink && (
              <a
                href={caso.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost group"
              >
                Visitar sitio
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            <Link href="/contacto" className="btn-grad">
              Quiero un proyecto similar
            </Link>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
