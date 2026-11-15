import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Cloud,
  Code2,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";
import { services, type Service } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Servicios | DAZZSOFT",
  description:
    "Desarrollo de software a medida, implementación de IA, agentes IA para empresas, DevOps & Cloud y automatización RPA.",
};

const icons: Record<Service["icon"], typeof Code2> = {
  code: Code2,
  sparkles: Sparkles,
  bot: Bot,
  cloud: Cloud,
  workflow: Workflow,
};

export default function ServiciosPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Servicios" }]}
        eyebrow="Servicios"
        title={
          <>
            Todo lo que tu empresa necesita,{" "}
            <span className="grad">en un solo equipo</span>
          </>
        }
        description="Desde la idea hasta producción: diseñamos, desarrollamos, desplegamos y acompañamos tu crecimiento."
      />

      <section className="relative px-6 pb-24 lg:pb-32 mt-4">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = icons[service.icon];
              return (
                <Reveal key={service.slug} delay={(i % 3) * 0.08}>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="card card-hover group block h-full p-7"
                  >
                    <div className="flex items-start justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-xl border border-primary/30 bg-ink-800 transition-colors group-hover:border-primary-soft/60">
                        <Icon className="h-6 w-6 text-primary-soft" />
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-mist-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-soft" />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-mist">
                      {service.summary}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
