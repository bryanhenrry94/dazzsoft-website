import type { Metadata } from "next";
import { Bot, Cloud, Code2, Database, Server } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Tecnologías | DAZZSOFT",
  description:
    "El stack tecnológico que usamos en DAZZSOFT: frontend, backend, datos, cloud/DevOps e inteligencia artificial.",
};

const stack = [
  {
    icon: Code2,
    title: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS"],
  },
  { icon: Server, title: "Backend", items: ["Node.js", "APIs REST"] },
  { icon: Database, title: "Datos", items: ["PostgreSQL", "SQL Server"] },
  { icon: Cloud, title: "Cloud & DevOps", items: ["AWS", "Docker", "CI/CD"] },
  {
    icon: Bot,
    title: "IA & Automatización",
    items: ["APIs de modelos de lenguaje", "RPA"],
  },
];

export default function TecnologiasPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Nosotros", href: "/nosotros" },
          { label: "Tecnologías" },
        ]}
        eyebrow="Stack tecnológico"
        title={
          <>
            El stack que usamos{" "}
            <span className="grad">para construir tu software</span>
          </>
        }
        description="Elegimos la tecnología según el problema que resolvemos, no al revés."
      />

      <section className="relative px-6 pb-24 lg:pb-32 mt-4">
        <div className="mx-auto max-w-5xl space-y-10">
          {stack.map(({ icon: Icon, title, items }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3 sm:w-56 sm:shrink-0">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-ink-800">
                    <Icon className="h-5 w-5 text-primary-soft" />
                  </div>
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                </div>
                <div className="flex flex-1 flex-wrap gap-3 border-t border-primary/10 pt-4 sm:border-t-0 sm:border-l sm:pl-6 sm:pt-0">
                  {items.map((item) => (
                    <div key={item} className="chip">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
