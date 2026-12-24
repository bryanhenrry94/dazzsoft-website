import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";
import { services, getServiceBySlug, type Service } from "@/lib/data/services";

const icons: Record<Service["icon"], typeof Code2> = {
  code: Code2,
  sparkles: Sparkles,
  bot: Bot,
  cloud: Cloud,
  workflow: Workflow,
};

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} | DAZZSOFT`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = icons[service.icon];

  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: service.title },
        ]}
        eyebrow="Servicio"
        title={service.title}
        description={service.description}
      />

      <section className="relative px-6 pb-24 lg:pb-32 mt-4">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-10">
            <Reveal>
              <div className="card p-6 md:p-8">
                <h2 className="font-display text-xl font-bold">El problema</h2>
                <ul className="mt-5 space-y-3">
                  {service.painPoints.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-sm leading-relaxed text-mist"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-soft shadow-[0_0_8px_hsl(var(--primary-soft))]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="card p-6 md:p-8">
                <h2 className="font-display text-xl font-bold">
                  Cómo trabajamos
                </h2>
                <div className="mt-6 space-y-6">
                  {service.approach.map((step, i) => (
                    <div key={step.title} className="flex gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-primary-soft/50 bg-ink-900 font-mono text-sm font-bold text-primary-soft shadow-[0_0_24px_hsl(var(--primary-soft)/.35)]">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div>
                        <h3 className="font-semibold">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-mist">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="card p-6 md:p-8">
                <h2 className="font-display text-xl font-bold">
                  Qué entregamos
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-3 text-sm leading-relaxed text-mist"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-soft" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {service.showcase && (
              <Reveal delay={0.2}>
                <Link
                  href={service.showcase.href}
                  className="card card-hover group block overflow-hidden"
                >
                  <div className="overflow-hidden border-b border-primary/15 bg-ink-900">
                    <Image
                      src={service.showcase.image}
                      alt={service.showcase.imageAlt}
                      width={2698}
                      height={1562}
                      sizes="(min-width: 1024px) 600px, 100vw"
                      className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-6 md:p-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary-soft">
                      Ejemplo real · AI Office
                    </p>
                    <h2 className="mt-3 font-display text-xl font-bold md:text-2xl">
                      {service.showcase.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-mist">
                      {service.showcase.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-soft">
                      Conocer AI Office
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.1} className="lg:self-start">
            <div className="card sticky top-28 space-y-6 p-6">
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-primary/30 bg-ink-800">
                <Icon className="h-6 w-6 text-primary-soft" />
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist-dim">
                  Tecnología
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.techStack.map((t) => (
                    <span key={t} className="chip whitespace-nowrap">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {service.commitments && service.commitments.length > 0 && (
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist-dim">
                    Lo que se pacta por escrito
                  </h3>
                  <div className="mt-3 divide-y divide-primary/10 overflow-hidden rounded-xl border border-primary/15">
                    {service.commitments.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-3 px-3 py-2.5"
                      >
                        <span className="text-xs text-mist md:text-sm">
                          {item.label}
                        </span>
                        <span className="grad whitespace-nowrap font-mono text-xs font-semibold md:text-sm">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.relatedCaseSlugs.length > 0 && (
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist-dim">
                    Casos relacionados
                  </h3>
                  <div className="mt-3 space-y-2">
                    {service.relatedCaseSlugs.map((caseSlug) => (
                      <Link
                        key={caseSlug}
                        href={`/casos-de-exito/${caseSlug}`}
                        className="block text-sm text-mist transition-colors hover:text-white"
                      >
                        Ver caso relacionado →
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <Link
                href="/contacto"
                className="btn-grad w-full !px-5 !py-3 !text-sm"
              >
                Cotizar este servicio
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
