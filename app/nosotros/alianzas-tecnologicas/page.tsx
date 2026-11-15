import type { Metadata } from "next";
import { Cloud, Database, Layers, Sparkles } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Alianzas tecnológicas | DAZZSOFT",
  description:
    "El ecosistema de plataformas y tecnologías sobre el que DAZZSOFT construye, despliega y automatiza software para sus clientes.",
};

const groups = [
  {
    icon: Cloud,
    title: "Cloud & infraestructura",
    items: ["AWS", "Docker"],
    description:
      "Desplegamos y escalamos la infraestructura de nuestros proyectos sobre AWS, usando contenedores Docker para que cada entorno sea consistente, reproducible y fácil de mantener.",
  },
  {
    icon: Layers,
    title: "Desarrollo de producto",
    items: ["Next.js", "Node.js", "APIs REST"],
    description:
      "Construimos aplicaciones web y backends sobre Next.js y Node.js, conectando sistemas a través de APIs REST para que tu software se integre con las herramientas que ya usas.",
  },
  {
    icon: Database,
    title: "Datos",
    items: ["PostgreSQL", "SQL Server"],
    description:
      "Modelamos la información de cada proyecto sobre bases de datos relacionales como PostgreSQL o SQL Server, según el contexto técnico y las necesidades de cada cliente.",
  },
  {
    icon: Sparkles,
    title: "Inteligencia artificial",
    items: ["APIs de modelos de lenguaje"],
    description:
      "Integramos capacidades de inteligencia artificial en sistemas existentes a través de APIs de modelos de lenguaje, aplicadas a casos de uso concretos dentro de tu operación.",
  },
];

export default function AlianzasTecnologicasPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Nosotros", href: "/nosotros" },
          { label: "Alianzas tecnológicas" },
        ]}
        eyebrow="Ecosistema tecnológico"
        title={
          <>
            Construimos sobre <span className="grad">plataformas líderes</span>
          </>
        }
        description="No elegimos tecnología por moda: usamos plataformas probadas para que cada proyecto sea confiable, seguro y fácil de mantener en el tiempo."
      />

      <section className="relative px-6 pb-24 lg:pb-32 mt-4">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 md:grid-cols-2">
            {groups.map(({ icon: Icon, title, items, description }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card h-full p-7">
                  <div className="flex items-center gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary/30 bg-ink-800">
                      <Icon className="h-6 w-6 text-primary-soft" />
                    </div>
                    <h3 className="font-display text-xl font-bold">{title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-mist">
                    {description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-primary/25 bg-ink-900/60 px-3 py-1 font-mono text-xs text-mist-light"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
