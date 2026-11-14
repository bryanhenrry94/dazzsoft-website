import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";
import { soluciones, getSolucionBySlug } from "@/lib/data/soluciones";
import { getServiceBySlug } from "@/lib/data/services";
import { getCaseBySlug } from "@/lib/data/casos";

export function generateStaticParams() {
  return soluciones.filter((s) => !s.href).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solucion = getSolucionBySlug(slug);
  if (!solucion) return {};
  return {
    title: `${solucion.title} | DAZZSOFT`,
    description: solucion.summary,
  };
}

export default async function SolucionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solucion = getSolucionBySlug(slug);
  if (!solucion) notFound();
  if (solucion.href) redirect(solucion.href);

  const relatedCase = solucion.caseSlug ? getCaseBySlug(solucion.caseSlug) : undefined;

  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Soluciones", href: "/soluciones" },
          { label: solucion.title },
        ]}
        eyebrow="Solución"
        title={solucion.title}
        description={solucion.description}
      />

      <section className="relative px-6 pb-24 lg:pb-32">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="card h-full p-7">
              <h2 className="font-display text-xl font-bold">Ideal para</h2>
              <ul className="mt-5 space-y-3">
                {solucion.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-mist">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-soft shadow-[0_0_8px_hsl(var(--primary-soft))]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.08}>
              <div className="card p-7">
                <h2 className="font-display text-xl font-bold">Servicios relacionados</h2>
                <div className="mt-5 flex flex-col gap-2">
                  {solucion.serviceSlugs.map((serviceSlug) => {
                    const service = getServiceBySlug(serviceSlug);
                    if (!service) return null;
                    return (
                      <Link
                        key={serviceSlug}
                        href={`/servicios/${serviceSlug}`}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-primary/15 bg-ink-900/50 px-4 py-3 text-sm font-medium transition-colors hover:border-primary-soft/40 hover:text-primary-soft"
                      >
                        {service.title}
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-mist-dim transition-colors group-hover:text-primary-soft" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {relatedCase && (
              <Reveal delay={0.16}>
                <Link
                  href={`/casos-de-exito/${relatedCase.slug}`}
                  className="card card-hover group block border-primary-soft/30 bg-primary-soft/[0.06] p-7"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary-soft">
                    Caso relacionado
                  </span>
                  <h3 className="mt-3 flex items-center justify-between gap-3 font-display text-lg font-bold">
                    {relatedCase.title}
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-mist-dim transition-colors group-hover:text-primary-soft" />
                  </h3>
                </Link>
              </Reveal>
            )}
          </div>
        </div>

        <Reveal delay={0.2} className="mx-auto mt-14 max-w-5xl text-center">
          <Link href="/contacto" className="btn-grad">
            Hablemos de tu proyecto
          </Link>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
