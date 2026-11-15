import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BarChart3, Cloud, FileCheck2 } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Econtia — Facturación y contabilidad | DAZZSOFT",
  description:
    "Econtia es la plataforma de facturación electrónica y contabilidad en la nube creada por DAZZSOFT para simplificar la gestión financiera de tu empresa.",
};

const features = [
  {
    icon: FileCheck2,
    title: "Facturación electrónica",
    description:
      "Emite comprobantes en segundos, sin complicaciones. Econtia genera tus documentos de venta siguiendo el formato electrónico, listos para enviar a tus clientes al instante.",
  },
  {
    icon: Cloud,
    title: "Contabilidad en la nube",
    description:
      "Accede a tu información financiera desde cualquier lugar. Al estar centralizada en la nube, tu equipo contable y tú consultan los mismos datos actualizados, sin depender de archivos locales.",
  },
  {
    icon: BarChart3,
    title: "Gestión empresarial",
    description:
      "Optimiza tus operaciones comerciales en una sola plataforma. Facturación, contabilidad y gestión conviven en un mismo sistema, en lugar de vivir en herramientas desconectadas entre sí.",
  },
];

export default function EcontiaPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Econtia" }]}
        eyebrow="Producto propio"
        title={
          <>
            Conoce <span className="grad">Econtia</span>
          </>
        }
        description="La plataforma de gestión empresarial creada por DAZZSOFT para simplificar la gestión financiera de tu empresa."
      />

      <section className="relative overflow-hidden px-6 pb-24 lg:pb-32 mt-4">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[100px]" />

        <div className="relative mx-auto grid max-w-6xl items-start gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-5">
            {features.map(({ icon: Icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card h-full p-6">
                  <div className="flex gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-primary-soft/30 bg-primary-soft/10">
                      <Icon className="h-5 w-5 text-primary-soft" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-mist">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal
              delay={0.3}
              className="flex flex-col gap-3 pt-2 sm:flex-row"
            >
              <a
                href="https://www.econtia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-grad group"
              >
                Conocer Econtia
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <Link href="/contacto" className="btn-ghost">
                Hablar con el equipo
              </Link>
            </Reveal>

            <Reveal delay={0.35}>
              <Link
                href="/casos-de-exito/econtia"
                className="inline-flex items-center gap-2 text-sm text-mist underline underline-offset-4 transition-colors hover:text-white"
              >
                Ver el caso de éxito de Econtia
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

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

      <Footer />
    </main>
  );
}
