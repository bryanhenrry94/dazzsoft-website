import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Cpu, GitBranch, Share2, Users } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Nosotros | DAZZSOFT",
  description:
    "Conoce al equipo de DAZZSOFT, cómo trabajamos, el ecosistema tecnológico sobre el que construimos y el stack que usamos en cada proyecto.",
};

const links = [
  {
    icon: Users,
    title: "Sobre Dazzsoft",
    description:
      "Nuestra misión, visión, valores y el equipo detrás de cada proyecto.",
    href: "/nosotros/sobre-dazzsoft",
  },
  {
    icon: GitBranch,
    title: "Metodología",
    description:
      "Cómo llevamos una idea a producción con sprints cortos y entregas frecuentes.",
    href: "/nosotros/metodologia",
  },
  {
    icon: Share2,
    title: "Alianzas tecnológicas",
    description:
      "El ecosistema de plataformas sobre el que construimos y desplegamos software.",
    href: "/nosotros/alianzas-tecnologicas",
  },
  {
    icon: Cpu,
    title: "Tecnologías",
    description:
      "El stack que usamos para construir, desplegar y automatizar tu software.",
    href: "/nosotros/tecnologias",
  },
];

export default function NosotrosPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Nosotros" }]}
        eyebrow="Nosotros"
        title={
          <>
            El equipo y la forma de trabajo{" "}
            <span className="grad">detrás de DAZZSOFT</span>
          </>
        }
        description="Quiénes somos, cómo trabajamos y la tecnología sobre la que construimos cada proyecto."
      />

      <section className="relative px-6 pb-24 lg:pb-32 mt-4">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 sm:grid-cols-2">
            {links.map(({ icon: Icon, title, description, href }, i) => (
              <Reveal key={href} delay={i * 0.08}>
                <Link
                  href={href}
                  className="card card-hover group flex h-full flex-col p-7"
                >
                  <div className="flex items-start justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-primary/30 bg-ink-800 transition-colors group-hover:border-primary-soft/60">
                      <Icon className="h-6 w-6 text-primary-soft" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-mist-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-soft" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    {description}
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
