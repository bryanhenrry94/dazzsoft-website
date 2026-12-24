"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/primitives";
import { productos } from "@/lib/data/productos";

/** Tarjetas de Econtia, Efirmex y AI Office. Se usa en la home y en /productos. */
export function ProductsGrid() {
  const [econtia, efirmex, aiOffice] = productos;

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
      {/* Econtia */}
      <Reveal className="h-full min-w-0">
        <article className="card group relative flex h-full flex-col overflow-hidden p-8">
          <ProductCopy producto={econtia} />
          <div className="relative mt-8 overflow-hidden rounded-xl border border-primary/20 bg-ink-900 shadow-2xl">
            <Image
              src="/images/projects/econtia-panel.webp"
              alt="Panel principal de Econtia con totales de ventas, compras y saldos"
              width={1344}
              height={767}
              sizes="(min-width: 1024px) 540px, 100vw"
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </article>
      </Reveal>

      {/* Efirmex: Cyrus asoma por encima de la tarjeta */}
      <Reveal delay={0.12} className="h-full min-w-0 pt-24 lg:pt-0">
        <article className="card group relative flex h-full flex-col overflow-visible p-8">
          <div className="pointer-events-none absolute -top-28 right-0 z-10 w-44 sm:-right-6 sm:w-52 lg:-top-32 lg:w-56">
            <div className="absolute inset-6 rounded-full bg-primary/40 blur-3xl" />
            <Image
              src="/images/efirmex/cyrus-004.webp"
              alt="Cyrus, la mascota de Efirmex, celebrando con los brazos arriba"
              width={1024}
              height={1024}
              sizes="224px"
              className="relative h-auto w-full animate-floaty drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]"
            />
          </div>

          <div className="pt-12 sm:pr-40 sm:pt-0 lg:pr-36">
            <ProductCopy producto={efirmex} />
          </div>

          <div className="relative mt-8 overflow-hidden rounded-xl border border-primary/20 bg-ink-950 font-mono text-[12px] leading-relaxed shadow-2xl">
            <div className="flex items-center gap-2 border-b border-primary/15 px-4 py-2.5 text-mist-dim">
              <span className="rounded bg-primary/20 px-1.5 py-0.5 text-[10px] font-semibold text-primary-soft">
                POST
              </span>
              /v1/invoices
              <span className="ml-auto rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                201 · authorized
              </span>
            </div>
            <pre className="overflow-x-auto px-4 py-4 text-mist">
              <code>
                {"{\n"}
                {"  "}<span className="text-primary-soft">&quot;customer&quot;</span>: {"{ "}
                <span className="text-primary-soft">&quot;name&quot;</span>:{" "}
                <span className="text-amber-300">&quot;Cliente S.A.&quot;</span>
                {" },\n"}
                {"  "}<span className="text-primary-soft">&quot;items&quot;</span>: [{"{ "}
                <span className="text-primary-soft">&quot;quantity&quot;</span>:{" "}
                <span className="text-amber-300">&quot;2&quot;</span>,{" "}
                <span className="text-primary-soft">&quot;unit_price&quot;</span>:{" "}
                <span className="text-amber-300">&quot;10.00&quot;</span>
                {" }]\n"}
                {"}"}
              </code>
            </pre>
          </div>
        </article>
      </Reveal>

      {/* AI Office: ocupa todo el ancho */}
      <Reveal delay={0.08} className="min-w-0 lg:col-span-2">
        <article className="card group relative grid items-center gap-10 overflow-hidden p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-[90px]" />
          <div className="relative">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-soft/30 bg-primary-soft/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary-soft">
              <Sparkles className="h-3 w-3" />
              Inteligencia artificial · Uso interno
            </span>
            <ProductCopy producto={aiOffice} />
          </div>
          <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-ink-900 shadow-2xl">
            <Image
              src="/images/projects/ai-office-office.webp"
              alt="Oficina virtual de AI Office: un mapa en pixel art donde el equipo humano y los agentes de IA trabajan en sus escritorios"
              width={2692}
              height={1570}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </article>
      </Reveal>
    </div>
  );
}

function ProductCopy({ producto }: { producto: (typeof productos)[number] }) {
  return (
    <>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary-soft">
        {producto.tagline}
      </p>
      <h3 className="mt-3 font-display text-3xl font-bold md:text-4xl">
        <span className="grad">{producto.name}</span>
      </h3>
      <p className="mt-4 leading-relaxed text-mist">{producto.description}</p>
      <ul className="mt-6 space-y-2.5">
        {producto.features.map((f) => (
          <li key={f} className="flex gap-3 text-sm">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-soft" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm italic text-mist-dim">{producto.audience}</p>
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <Link href={producto.href} className="btn-grad group/btn !px-5 !py-2.5 !text-sm">
          Conocer {producto.name}
          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
        </Link>
        <a
          href={producto.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-mist underline underline-offset-4 transition-colors hover:text-white"
        >
          {producto.externalLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </>
  );
}

export function ProductsSection() {
  return (
    <section id="productos" className="relative overflow-hidden px-6 py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[460px] w-[460px] rounded-full bg-primary-soft/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Productos propios"
          tone="primary-soft"
          title={
            <>
              Software que <span className="grad">construimos y operamos</span>
            </>
          }
          description="Además de desarrollar a medida, creamos nuestros propios productos: facturación electrónica, gestión financiera y equipos de trabajo potenciados con inteligencia artificial."
        />
        <ProductsGrid />
      </div>
    </section>
  );
}
