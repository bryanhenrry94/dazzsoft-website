import type { Metadata } from "next";
import Link from "next/link";
import { Bot, Building2, FileCode2, Headset, Receipt } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";
import { soluciones } from "@/lib/data/soluciones";

export const metadata: Metadata = {
  title: "Soluciones | DAZZSOFT",
  description:
    "Soluciones de software pensadas para cómo opera tu negocio: ERP, cobranza y atención al cliente, automatización de procesos, facturación y contabilidad, y API de facturación electrónica.",
};

const iconMap = {
  building: Building2,
  receipt: Receipt,
  headset: Headset,
  bot: Bot,
  code: FileCode2,
};

export default function SolucionesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Soluciones" }]}
        eyebrow="Soluciones"
        title={
          <>
            Soluciones pensadas para{" "}
            <span className="grad">cómo opera tu negocio</span>
          </>
        }
        description="No partimos de un producto genérico. Partimos de los problemas reales que resolvemos para empresas como la tuya."
      />

      <section className="relative px-6 pb-24 lg:pb-32">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {soluciones.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <Reveal key={s.slug} delay={(i % 2) * 0.08}>
                <Link
                  href={s.href ?? `/soluciones/${s.slug}`}
                  className="card card-hover group flex h-full flex-col p-7"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary/30 bg-ink-800 transition-colors group-hover:border-primary-soft/60">
                    <Icon className="h-6 w-6 text-primary-soft" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{s.summary}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Footer />
    </main>
  );
}
