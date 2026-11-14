import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";
import { casos } from "@/lib/data/casos";

export const metadata: Metadata = {
  title: "Casos de éxito | DAZZSOFT",
  description:
    "Proyectos reales de desarrollo de software, automatización RPA y DevOps que ya están generando resultados para nuestros clientes.",
};

export default function CasosDeExitoPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Casos de éxito" }]}
        eyebrow="Casos de éxito"
        title={
          <>
            Proyectos que ya están{" "}
            <span className="grad">generando resultados</span>
          </>
        }
        description="Ideas que transformamos en soluciones digitales exitosas, junto a empresas reales."
      />

      <section className="relative px-6 pb-24 lg:pb-32">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {casos.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.08}>
              <Link
                href={`/casos-de-exito/${c.slug}`}
                className="card card-hover group block h-full overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-primary/15">
                  {c.image ? (
                    <Image
                      src={c.image}
                      alt={`Proyecto ${c.title}`}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-ink-800" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-primary-soft/40 bg-ink-900/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-primary-soft backdrop-blur">
                    {c.client}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-bold">{c.title}</h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-mist-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-soft" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{c.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
