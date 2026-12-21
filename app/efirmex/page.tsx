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
const SIGNUP = "https://app.efirmex.com/registro";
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

const plans = [
  {
    name: "Pruebas",
    price: "Gratis",
    period: "",
    description: "Para integrar y probar sin compromiso.",
    features: [
      "Emisión ilimitada en ambiente de pruebas",
      "API y portal completos",
      "Prueba de 14 días en producción",
      "Sin tarjeta de crédito",
    ],
  },
  {
    name: "Portal",
    price: "$50",
    period: "/año",
    description: "Para emitir desde la web, sin integrar nada.",
    features: [
      "Comprobantes ilimitados (uso justo)",
      "Los 6 tipos de comprobantes",
      "Envío de RIDE y XML al cliente",
      "1 empresa (RUC) incluida",
    ],
  },
  {
    name: "API Inicio",
    price: "$290",
    period: "/año",
    description: "Para conectar tu ERP, SaaS o POS.",
    highlight: true,
    features: [
      "1.000 comprobantes al mes",
      "API REST y webhooks",
      "Empresas ilimitadas",
      "Portal incluido",
    ],
  },
  {
    name: "API Integrador",
    price: "$990",
    period: "/año",
    description: "Para integradores con alto volumen.",
    features: [
      "5.000 comprobantes al mes",
      "API REST y webhooks",
      "Empresas ilimitadas",
      "Portal incluido",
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

      {/* Hero con Cyrus */}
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
              Envías un JSON y Efirmex genera el XML, lo firma, lo autoriza con
              el SRI y le entrega el RIDE a tu cliente. Conecta tu ERP, SaaS o
              punto de venta en días, no en meses.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={SIGNUP}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-grad group"
              >
                Crear cuenta de prueba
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
              Gratis en ambiente de pruebas · Sin tarjeta de crédito
            </p>
          </Reveal>

          <Reveal
            delay={0.15}
            className="relative mx-auto w-full max-w-[460px]"
          >
            <div className="absolute inset-[12%] rounded-full bg-brand-grad opacity-40 blur-[70px]" />
            <div className="absolute inset-[6%] rounded-full border border-primary-soft/25" />
            <div className="absolute inset-[18%] rounded-full border border-dashed border-primary/25" />

            <Image
              src="/images/efirmex/cyrus-004.webp"
              alt="Cyrus, la mascota de Efirmex, con su chaqueta azul celebrando con los brazos arriba"
              width={1024}
              height={1024}
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className="relative h-auto w-full animate-floaty drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
            />

            <div className="absolute -left-2 top-[18%] flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-ink-800/90 px-3 py-2 text-xs font-semibold shadow-xl backdrop-blur sm:-left-8">
              <BadgeCheck className="h-4 w-4 text-emerald-400" />
              Autorizado por el SRI
            </div>
            <div className="absolute -right-2 bottom-[16%] flex items-center gap-2 rounded-xl border border-primary/30 bg-ink-800/90 px-3 py-2 font-mono text-xs shadow-xl backdrop-blur sm:-right-6">
              <span className="text-primary-soft">POST</span> /v1/invoices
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

          {/* Ejemplo de código, con Cyrus mostrando la tablet */}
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

              <div className="pointer-events-none absolute -bottom-16 -right-4 hidden w-56 sm:block lg:-bottom-20 lg:-right-10 lg:w-64">
                <Image
                  src="/images/efirmex/cyrus-005.webp"
                  alt="Cyrus mostrando en una tablet un comprobante emitido"
                  width={1024}
                  height={1024}
                  sizes="256px"
                  className="h-auto w-full animate-floaty drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)]"
                />
              </div>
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
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-[15%] rounded-full bg-primary/30 blur-[60px]" />
            <Image
              src="/images/efirmex/cyrus-001.webp"
              alt="Cyrus revisando una lista de comprobantes autorizados por el SRI"
              width={1024}
              height={1024}
              sizes="(min-width: 1024px) 384px, 80vw"
              className="relative h-auto w-full drop-shadow-[0_24px_36px_rgba(0,0,0,0.45)]"
            />
          </Reveal>

          <div>
            <Reveal>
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

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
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
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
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
            <Reveal delay={0.1} className="mx-auto mb-14 hidden w-56 lg:block">
              <Image
                src="/images/efirmex/cyrus-007.webp"
                alt="Cyrus sosteniendo un escudo de seguridad junto a comprobantes electrónicos"
                width={1024}
                height={1024}
                sizes="224px"
                className="h-auto w-full animate-floaty drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)]"
              />
            </Reveal>
          </div>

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

      {/* API o portal */}
      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Dos formas de emitir"
            title={
              <>
                Por API o desde el <span className="grad">portal web</span>
              </>
            }
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="card h-full p-8">
                <FileCode2 className="h-7 w-7 text-primary-soft" />
                <h3 className="mt-5 font-display text-2xl font-bold">
                  API REST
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
                  Portal web
                </h3>
                <p className="mt-3 leading-relaxed text-mist">
                  Emite, consulta y descarga el RIDE y el XML de tus
                  comprobantes desde el navegador, sin escribir una línea de
                  código. Ideal para negocios sin sistema propio.
                </p>
              </div>
            </Reveal>
          </div>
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
            description="Precios anuales en USD más IVA. El pago anual incluye 2 meses gratis; también hay planes mensuales."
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
                    Empezar
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-mist-dim">
            Comprobantes adicionales en planes API: $0,02 c/u. ¿Más de 50.000 al
            mes?{" "}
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

      {/* CTA final con Cyrus dando la bienvenida */}
      <section className="px-6 pb-24 lg:pb-32">
        <Reveal className="relative mx-auto max-w-6xl">
          <div className="relative overflow-visible rounded-3xl border border-primary/25 bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900 px-8 py-12 md:px-14 md:py-16">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
              <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/25 blur-[90px]" />
            </div>
            <div className="relative grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
              <div>
                <h2 className="text-balance font-display text-3xl font-bold md:text-4xl lg:text-5xl">
                  Emite tu primera factura <span className="grad">hoy</span>
                </h2>
                <p className="mt-4 max-w-lg leading-relaxed text-mist">
                  Crea tu cuenta, sube tu firma electrónica y prueba la API en
                  el ambiente de pruebas del SRI. Nuestro equipo te acompaña en
                  la integración.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={SIGNUP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-grad group"
                  >
                    <Send className="h-4 w-4" />
                    Crear cuenta de prueba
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
              <div className="relative mx-auto -mb-12 w-64 md:-mb-16 md:-mt-28 md:w-80">
                <Image
                  src="/images/efirmex/cyrus-002.webp"
                  alt="Cyrus sosteniendo un cartel de bienvenida de Efirmex"
                  width={1024}
                  height={1024}
                  sizes="320px"
                  className="h-auto w-full drop-shadow-[0_24px_36px_rgba(0,0,0,0.5)]"
                />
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
