import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";
import { ProductsGrid } from "@/components/products-section";

export const metadata: Metadata = {
  title: "Productos — Econtia y Efirmex | DAZZSOFT",
  description:
    "Productos propios de DAZZSOFT: Econtia, la plataforma de facturación y contabilidad en la nube, y Efirmex, la API de facturación electrónica.",
};

const comparison = [
  {
    question: "¿Necesitas un sistema completo para gestionar tu empresa?",
    answer: "Econtia",
    href: "/econtia",
    detail:
      "Facturación, contabilidad, inventario, bancos y reportes en una sola plataforma web, sin desarrollar nada.",
  },
  {
    question: "¿Ya tienes un ERP, SaaS o punto de venta propio?",
    answer: "Efirmex",
    href: "/efirmex",
    detail:
      "Conecta tu sistema a la API y emite comprobantes electrónicos autorizados por el SRI enviando solo un JSON.",
  },
];

export default function ProductosPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Productos" }]}
        eyebrow="Productos propios"
        title={
          <>
            Nuestros <span className="grad">productos</span>
          </>
        }
        description="Plataformas que DAZZSOFT diseña, desarrolla y opera para simplificar la facturación electrónica y la gestión financiera de las empresas."
      />

      <section className="relative px-6 pb-20 pt-10 lg:pb-28">
        <div className="mx-auto max-w-6xl">
          <ProductsGrid />
        </div>
      </section>

      <section className="px-6 pb-24 lg:pb-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
              ¿Cuál es para ti?
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {comparison.map((c, i) => (
              <Reveal key={c.answer} delay={i * 0.08}>
                <Link
                  href={c.href}
                  className="card card-hover block h-full p-7"
                >
                  <p className="text-mist">{c.question}</p>
                  <p className="mt-3 font-display text-2xl font-bold">
                    Te conviene <span className="grad">{c.answer}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    {c.detail}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
