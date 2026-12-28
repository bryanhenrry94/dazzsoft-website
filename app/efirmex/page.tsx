import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Braces,
  Building2,
  CheckCircle2,
  Code2,
  FileCode2,
  FileSignature,
  KeyRound,
  LayoutDashboard,
  Mail,
  RefreshCcw,
  Repeat2,
  Send,
  ShieldCheck,
  TestTube2,
  TriangleAlert,
  Webhook,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  GlowBackdrop,
  Reveal,
  SectionHeading,
} from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Efirmex — API de facturación electrónica | DAZZSOFT",
  description:
    "Efirmex es la API REST de DAZZSOFT para emitir comprobantes electrónicos del SRI de Ecuador desde tu ERP, SaaS o punto de venta: envías un JSON y Efirmex genera, firma, autoriza y entrega el comprobante.",
};

const EFIRMEX = "https://efirmex.com";
// Alta asistida: no hay registro público; la cuenta de pruebas se pide por contacto.
const SIGNUP = "https://efirmex.com/#contacto";
const DOCS = "https://efirmex.com/docs";
const QUICKSTART = "https://efirmex.com/docs/inicio-rapido";

const steps = [
  {
    icon: Braces,
    title: "Envías un JSON",
    description:
      "Tu sistema manda los datos del comprobante: cliente, ítems, impuestos y formas de pago. Sin armar XML a mano.",
  },
  {
    icon: ShieldCheck,
    title: "Validamos y firmamos",
    description:
      "Efirmex genera el XML según la ficha técnica del SRI, verifica los totales, calcula la clave de acceso y firma con XAdES-BES.",
  },
  {
    icon: BadgeCheck,
    title: "Autorizamos con el SRI",
    description:
      "Enviamos el comprobante al SRI y te devolvemos el número de autorización. Si el SRI está lento, reintentamos por ti.",
  },
  {
    icon: Mail,
    title: "Entregamos al cliente",
    description:
      "Tu cliente recibe el RIDE en PDF y el XML autorizado por correo, a nombre de tu empresa.",
  },
];

const documentTypes = [
  { code: "01", name: "Factura", endpoint: "/v1/invoices" },
  {
    code: "07",
    name: "Comprobante de retención",
    endpoint: "/v1/withholdings",
  },
  { code: "04", name: "Nota de crédito", endpoint: "/v1/credit-notes" },
  { code: "05", name: "Nota de débito", endpoint: "/v1/debit-notes" },
  { code: "06", name: "Guía de remisión", endpoint: "/v1/delivery-guides" },
  {
    code: "03",
    name: "Liquidación de compra",
    endpoint: "/v1/purchase-settlements",
  },
];

const devFeatures = [
  {
    icon: Repeat2,
    title: "Sin duplicados",
    description:
      "El mismo reference_code siempre devuelve el mismo comprobante. Reintenta sin miedo a emitir dos veces.",
  },
  {
    icon: RefreshCcw,
    title: "Reintentos automáticos",
    description:
      "Si el SRI no responde, el comprobante queda en cola y se reintenta durante días.",
  },
  {
    icon: Webhook,
    title: "Webhooks firmados",
    description:
      "Si la autorización no llega a tiempo, recibes el resultado en tu sistema mediante un webhook firmado.",
  },
  {
    icon: TestTube2,
    title: "Ambiente de pruebas real",
    description:
      "El sandbox usa el ambiente de pruebas del SRI, para validar tu integración antes de producción.",
  },
  {
    icon: Building2,
    title: "Multiempresa",
    description:
      "Una cuenta gestiona varios RUC, cada uno con su firma, establecimientos y puntos de emisión.",
  },
  {
    icon: KeyRound,
    title: "Certificado protegido",
    description:
      "Tu archivo .p12 y su clave se guardan cifrados y la API nunca los devuelve.",
  },
  {
    icon: TriangleAlert,
    title: "Errores legibles",
    description:
      "Respuestas en formato estándar (RFC 9457) que indican exactamente qué campo corregir.",
  },
  {
    icon: Code2,
    title: "Cualquier lenguaje",
    description:
      "Si tu sistema puede hacer una petición HTTP, puede facturar: PHP, Java, C#, Python, Node.js, Go…",
  },
];

// Precios tomados de efirmex.com (packages/contracts/src/plans.ts del repo efirmex).
const plans = [
  {
    name: "Pruebas",
    price: "Gratis",
    period: "",
    note: "Sin tarjeta de crédito",
    description: "Para integrar y probar sin compromiso.",
    cta: "Solicitar cuenta",
    features: [
      "Ilimitados en el ambiente de pruebas",
      "API, webhooks y portal de consulta",
      "SRI de pruebas (celcer)",
      "Producción al contratar un plan",
    ],
  },
  {
    name: "API Inicio",
    price: "$120",
    period: "/año",
    note: "o $12 al mes + IVA",
    description: "Para conectar tu sistema, POS o tienda en línea.",
    cta: "Contratar",
    features: [
      "500 comprobantes al mes",
      "API REST y webhooks",
      "Empresas ilimitadas",
      "Excedente: $0,02 por comprobante",
    ],
  },
  {
    name: "API Crecimiento",
    price: "$290",
    period: "/año",
    note: "o $29 al mes + IVA",
    description:
      "Para sistemas que ya emiten a diario, para una o varias empresas.",
    cta: "Contratar",
    highlight: true,
    features: [
      "2.000 comprobantes al mes",
      "API REST y webhooks",
      "Empresas ilimitadas",
      "Excedente: $0,015 por comprobante",
    ],
  },
  {
    name: "API Integrador",
    price: "$590",
    period: "/año",
    note: "o $59 al mes + IVA",
    description: "Para ERP y SaaS que facturan por muchas empresas.",
    cta: "Contratar",
    features: [
      "6.000 comprobantes al mes",
      "API REST y webhooks",
      "Empresas ilimitadas",
      "Excedente: $0,01 por comprobante",
    ],
  },
];

/* Pequeño resaltado de sintaxis para los bloques JSON */
const K = ({ children }: { children: string }) => (
  <span className="text-primary-soft">&quot;{children}&quot;</span>
);
const S = ({ children }: { children: string }) => (
  <span className="text-amber-300">&quot;{children}&quot;</span>
);

function CodeWindow({
  method,
  path,
  status,
  children,
}: {
  method?: string;
  path: string;
  status?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-primary/25 bg-ink-950 shadow-2xl">
      <div className="flex items-center gap-2 border-b border-primary/15 px-4 py-3 font-mono text-xs text-mist-dim">
        {method && (
          <span className="rounded bg-primary/20 px-1.5 py-0.5 text-[10px] font-semibold text-primary-soft">
            {method}
          </span>
        )}
        <span className="truncate">{path}</span>
        {status && (
          <span className="ml-auto shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
            {status}
          </span>
        )}
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-mist">
        <code>{children}</code>
      </pre>
    </div>
  );
}

function ScreenshotCard({
  src,
  width,
  height,
  alt,
  title,
  description,
  url,
  large,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  description: string;
  url: string;
  large?: boolean;
}) {
  return (
    <figure className="card group flex h-full flex-col overflow-hidden p-0">
      <div className="flex items-center gap-2 border-b border-primary/15 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-[11px] text-mist-dim">
          {url}
        </span>
      </div>
      <div className={`relative overflow-hidden ${large ? "flex-1" : ""}`}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={
            large
              ? "(min-width: 1024px) 640px, 100vw"
              : "(min-width: 1024px) 460px, 100vw"
          }
          className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <figcaption className="border-t border-primary/15 p-5">
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-mist">{description}</p>
      </figcaption>
    </figure>
  );
}

export default function EfirmexPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <header className="relative overflow-hidden px-6 pb-20 pt-32 lg:pb-28 lg:pt-36">
        <GlowBackdrop />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-mist-dim"
            >
              <Link
                href="/"
                className="transition-colors hover:text-mist-light"
              >
                Inicio
              </Link>
              <span className="text-mist-dim/60">/</span>
              <Link
                href="/productos"
                className="transition-colors hover:text-mist-light"
              >
                Productos
              </Link>
              <span className="text-mist-dim/60">/</span>
              <span className="text-mist-light">Efirmex</span>
            </nav>

            <Image
              src="/images/efirmex/efirmex-logo-blanco.webp"
              alt="Efirmex"
              width={906}
              height={256}
              priority
              className="h-11 w-auto"
            />

            <h1 className="mt-7 text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              Facturación electrónica para el SRI,{" "}
              <span className="grad">por API</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-mist">
              Una API REST para integradores: tu sistema envía un JSON y Efirmex
              genera el XML, lo firma, lo autoriza con el SRI, le entrega el
              RIDE a tu cliente y te devuelve el resultado. Conecta tu ERP, SaaS
              o punto de venta en días, no en meses.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={SIGNUP}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-grad group"
              >
                Solicitar cuenta de prueba
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={DOCS}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <BookOpen className="h-4 w-4" />
                Ver documentación
              </a>
            </div>
            <p className="mt-4 text-sm text-mist-dim">
              Sandbox gratis, sin tarjeta · Producción al contratar un plan
            </p>
          </Reveal>

          {/* Flujo de un comprobante: del sistema del cliente al SRI */}
          <Reveal
            delay={0.15}
            className="relative mx-auto w-full max-w-[460px]"
          >
            <div className="absolute inset-[10%] rounded-full bg-brand-grad opacity-30 blur-[80px]" />
            <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-ink-950/90 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2 border-b border-primary/15 px-4 py-3 font-mono text-xs text-mist-dim">
                <span className="rounded bg-primary/20 px-1.5 py-0.5 text-[10px] font-semibold text-primary-soft">
                  POST
                </span>
                api.efirmex.com/v1/invoices
              </div>
              <ol className="space-y-1 p-4">
                {steps.map(({ icon: Icon, title }, i) => (
                  <li
                    key={title}
                    className="flex items-center gap-3 rounded-xl px-3 py-3"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-primary-soft/30 bg-primary-soft/10">
                      <Icon className="h-4 w-4 text-primary-soft" />
                    </span>
                    <span className="text-sm font-medium">{title}</span>
                    <span className="ml-auto font-mono text-[11px] text-mist-dim">
                      0{i + 1}
                    </span>
                  </li>
                ))}
              </ol>
              <div className="flex items-center gap-2 border-t border-primary/15 px-4 py-3 text-xs">
                <BadgeCheck className="h-4 w-4 text-emerald-400" />
                <span className="font-semibold text-emerald-400">
                  authorized
                </span>
                <span className="ml-auto font-mono text-mist-dim">
                  201 Created
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Cómo funciona */}
      <section className="relative px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Cómo funciona"
            title={
              <>
                Del JSON al comprobante <span className="grad">autorizado</span>
              </>
            }
            description="Efirmex se encarga de todo lo que exige el SRI para que tu equipo solo se preocupe por enviar los datos."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.08} className="h-full">
                <div className="card h-full p-6">
                  <div className="flex items-center justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-primary-soft/30 bg-primary-soft/10">
                      <Icon className="h-5 w-5 text-primary-soft" />
                    </div>
                    <span className="font-mono text-sm text-mist-dim">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Ejemplo de código */}
          <div className="relative mt-20 grid gap-6 lg:grid-cols-2">
            <Reveal className="min-w-0">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mist-dim">
                Tu sistema envía
              </p>
              <CodeWindow method="POST" path="api.efirmex.com/v1/invoices">
                {"{\n"}
                {"  "}
                <K>reference_code</K>: <S>VENTA-1042</S>,{"\n"}
                {"  "}
                <K>establishment</K>: <S>001</S>,{"\n"}
                {"  "}
                <K>emission_point</K>: <S>001</S>,{"\n"}
                {"  "}
                <K>customer</K>: {"{\n"}
                {"    "}
                <K>identification_type</K>: <S>04</S>,{"\n"}
                {"    "}
                <K>identification</K>: <S>0999999999001</S>,{"\n"}
                {"    "}
                <K>name</K>: <S>Cliente Demo S.A.</S>,{"\n"}
                {"    "}
                <K>email</K>: <S>facturas@cliente.com</S>
                {"\n"}
                {"  },\n"}
                {"  "}
                <K>items</K>: [{"{\n"}
                {"    "}
                <K>description</K>: <S>Servicio mensual</S>,{"\n"}
                {"    "}
                <K>quantity</K>: <S>1</S>,{"\n"}
                {"    "}
                <K>unit_price</K>: <S>10.00</S>,{"\n"}
                {"    "}
                <K>taxes</K>: [{"{ "}
                <K>code</K>: <S>2</S>, <K>percentage_code</K>: <S>4</S>
                {" }]\n"}
                {"  }],\n"}
                {"  "}
                <K>payments</K>: [{"{ "}
                <K>method</K>: <S>20</S>, <K>amount</K>: <S>11.50</S>
                {" }]\n"}
                {"}"}
              </CodeWindow>
            </Reveal>

            <Reveal delay={0.1} className="relative min-w-0">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mist-dim">
                Efirmex responde
              </p>
              <CodeWindow path="Respuesta" status="201 Created">
                {"{\n"}
                {"  "}
                <K>status</K>:{" "}
                <span className="text-emerald-400">&quot;authorized&quot;</span>
                ,{"\n"}
                {"  "}
                <K>number</K>: <S>001-001-000000123</S>,{"\n"}
                {"  "}
                <K>access_key</K>: <S>2012202601…</S>,{"\n"}
                {"  "}
                <K>authorization_number</K>: <S>2012202601…</S>,{"\n"}
                {"  "}
                <K>totals</K>: {"{ "}
                <K>total</K>: <S>11.50</S>
                {" },\n"}
                {"  "}
                <K>links</K>: {"{\n"}
                {"    "}
                <K>xml</K>: <S>/v1/documents/…/xml</S>,{"\n"}
                {"    "}
                <K>pdf</K>: <S>/v1/documents/…/pdf</S>
                {"\n"}
                {"  }\n"}
                {"}"}
              </CodeWindow>
            </Reveal>
          </div>
          <p className="mt-6 text-sm text-mist-dim">
            Ejemplo simplificado. Consulta todos los campos en la{" "}
            <a
              href={QUICKSTART}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white"
            >
              guía de inicio rápido
            </a>
            .
          </p>
        </div>
      </section>

      {/* Comprobantes */}
      <section className="relative overflow-hidden px-6 py-24 lg:py-28">
        <div className="pointer-events-none absolute -left-40 top-1/4 h-[460px] w-[460px] rounded-full bg-primary/10 blur-[110px]" />
        <div className="relative mx-auto max-w-6xl">
          <div>
            <Reveal className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary-soft">
                Comprobantes
              </p>
              <h2 className="mt-3 text-balance font-display text-3xl font-bold md:text-4xl lg:text-5xl">
                Los 6 comprobantes del SRI,{" "}
                <span className="grad">un endpoint cada uno</span>
              </h2>
              <p className="mt-4 leading-relaxed text-mist">
                Todos se generan según la ficha técnica del SRI y se firman con
                el certificado de tu empresa.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {documentTypes.map((d, i) => (
                <Reveal key={d.code} delay={i * 0.05}>
                  <div className="card flex items-center gap-4 p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-grad font-mono text-sm font-bold text-ink-950">
                      {d.code}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold">{d.name}</p>
                      <p className="truncate font-mono text-xs text-mist-dim">
                        POST {d.endpoint}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Para desarrolladores */}
      <section className="relative px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            align="left"
            eyebrow="Hecho para integradores"
            title={
              <>
                Una API pensada para <span className="grad">no fallar</span>
              </>
            }
            description="Para ERP, SaaS y puntos de venta que emiten comprobantes todos los días y no pueden detenerse si el SRI se cae."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {devFeatures.map(({ icon: Icon, title, description }, i) => (
              <Reveal key={title} delay={(i % 4) * 0.06} className="h-full">
                <div className="card card-hover h-full p-6">
                  <Icon className="h-6 w-6 text-primary-soft" />
                  <h3 className="mt-4 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Documentación y herramientas para integrar */}
      <section className="relative overflow-hidden px-6 py-24 lg:py-28">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Documentación"
            title={
              <>
                Todo lo que necesitas para{" "}
                <span className="grad">integrar</span>
              </>
            }
            description="Guías paso a paso, una referencia interactiva de la API para probar cada endpoint y un panel para crear tus credenciales y webhooks."
          />

          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <Reveal className="min-w-0">
              <ScreenshotCard
                src="/images/projects/efirmex-openapi.webp"
                width={3022}
                height={1726}
                alt="Referencia interactiva de la API de Efirmex mostrando el endpoint para emitir una factura con ejemplo de solicitud y respuesta"
                title="Referencia interactiva"
                description="Cada endpoint con sus campos, ejemplos en curl y respuestas. Pruébalos desde el navegador."
                url="efirmex.com/docs/referencia"
                large
              />
            </Reveal>
            <div className="grid min-w-0 gap-6">
              <Reveal delay={0.08} className="min-w-0">
                <ScreenshotCard
                  src="/images/projects/efirmex-documentacion.webp"
                  width={3022}
                  height={1720}
                  alt="Documentación de la API de Efirmex con URLs base de sandbox y producción y convenciones"
                  title="Guías en español"
                  description="Inicio rápido, autenticación, ambientes, comprobantes, webhooks y catálogos del SRI."
                  url="efirmex.com/docs"
                />
              </Reveal>
              <Reveal delay={0.14} className="min-w-0">
                <ScreenshotCard
                  src="/images/projects/efirmex-api-webhooks.webp"
                  width={3022}
                  height={1720}
                  alt="Panel de Efirmex para crear credenciales OAuth y registrar webhooks por ambiente"
                  title="Credenciales y webhooks"
                  description="Crea credenciales OAuth 2.0 y registra webhooks firmados con HMAC por ambiente."
                  url="app.efirmex.com"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Emisión por API, portal de administración */}
      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Portal de administración"
            title={
              <>
                Tu sistema emite por API;{" "}
                <span className="grad">el portal te muestra todo</span>
              </>
            }
            description="Efirmex es un servicio para integradores: la emisión siempre entra por la API. El portal no emite comprobantes; sirve para configurar tu cuenta y consultar lo emitido."
          />

          <Reveal className="min-w-0">
            <ScreenshotCard
              src="/images/projects/efirmex-portal-facturas.webp"
              width={2880}
              height={1720}
              alt="Portal de Efirmex: listado de facturas con su estado de autorización y acciones para ver y descargar"
              title="Consulta todo lo emitido"
              description="Estado de autorización de cada comprobante y descarga del RIDE y el XML."
              url="app.efirmex.com"
              large
            />
          </Reveal>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="card h-full p-8">
                <FileCode2 className="h-7 w-7 text-primary-soft" />
                <h3 className="mt-5 font-display text-2xl font-bold">
                  API REST: aquí se emite
                </h3>
                <p className="mt-3 leading-relaxed text-mist">
                  Integra la facturación electrónica en tu propio software.
                  Autenticación OAuth 2.0, ambientes de pruebas y producción
                  separados, y especificación OpenAPI para generar tu cliente.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="h-full">
              <div className="card h-full p-8">
                <LayoutDashboard className="h-7 w-7 text-primary-soft" />
                <h3 className="mt-5 font-display text-2xl font-bold">
                  Portal: administra y consulta
                </h3>
                <p className="mt-3 leading-relaxed text-mist">
                  Configura empresas, firmas, credenciales y webhooks, y
                  consulta o descarga el RIDE y el XML de todo lo emitido por tu
                  sistema.
                </p>
              </div>
            </Reveal>
          </div>

          <p className="mt-8 text-center text-sm text-mist-dim">
            ¿Necesitas emitir desde una pantalla, o también contabilidad,
            inventario y cartera?{" "}
            <Link
              href="/econtia"
              className="underline underline-offset-4 hover:text-white"
            >
              Econtia
            </Link>
            , el ERP de DAZZSOFT, cubre todo eso.
          </p>
        </div>
      </section>

      {/* Planes */}
      <section className="relative overflow-hidden px-6 py-24 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Planes"
            title={
              <>
                Empieza <span className="grad">gratis</span>, paga al emitir en
                producción
              </>
            }
            description="En dólares, más IVA. El ambiente de pruebas es gratis siempre; producción se habilita al contratar un plan. Pagando el año, 2 meses son gratis."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06} className="h-full">
                <div
                  className={`card relative flex h-full flex-col p-6 ${
                    p.highlight
                      ? "border-primary-soft/60 shadow-[0_0_50px_-12px_hsl(var(--primary-soft)/0.5)]"
                      : ""
                  }`}
                >
                  {p.highlight && (
                    <span className="absolute -top-3 left-6 rounded-full bg-brand-grad px-3 py-1 text-[11px] font-bold text-ink-950">
                      Recomendado
                    </span>
                  )}
                  <h3 className="font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-mist">{p.description}</p>
                  <p className="mt-5 font-display text-4xl font-bold">
                    {p.price}
                    <span className="text-base font-normal text-mist">
                      {p.period}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-mist-dim">{p.note}</p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-soft" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={SIGNUP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-7 ${p.highlight ? "btn-grad" : "btn-ghost"} !py-2.5 !text-sm`}
                  >
                    {p.cta}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-mist-dim">
            Todos los planes incluyen el portal de administración y consulta.
            Nunca detenemos tu emisión: el excedente se cobra al cerrar el mes.
            ¿Más volumen?{" "}
            <Link
              href="/contacto"
              className="underline underline-offset-4 hover:text-white"
            >
              Escríbenos
            </Link>
            . Precios vigentes en{" "}
            <a
              href={`${EFIRMEX}/#precios`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white"
            >
              efirmex.com
            </a>
            .
          </p>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-6 pb-24 lg:pb-32">
        <Reveal className="relative mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900 px-8 py-12 md:px-14 md:py-16">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/25 blur-[90px]" />
            </div>
            <div className="relative">
              <div>
                <h2 className="text-balance font-display text-3xl font-bold md:text-4xl lg:text-5xl">
                  Emite tu primera factura <span className="grad">hoy</span>
                </h2>
                <p className="mt-4 max-w-lg leading-relaxed text-mist">
                  Solicita tu cuenta de prueba gratis, sube tu firma electrónica
                  y conecta tu sistema al ambiente de pruebas del SRI. Nuestro
                  equipo te acompaña en la integración.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={SIGNUP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-grad group"
                  >
                    <Send className="h-4 w-4" />
                    Solicitar cuenta de prueba
                  </a>
                  <a
                    href={EFIRMEX}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <FileSignature className="h-4 w-4" />
                    Visitar efirmex.com
                  </a>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-mist-dim">
            Efirmex es un producto de DAZZSOFT y no está afiliado al Servicio de
            Rentas Internas (SRI).
          </p>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
