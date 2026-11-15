import type { Metadata } from "next";
import { MessageSquare, PlayCircle, Repeat } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Metodología | DAZZSOFT",
  description:
    "Cómo trabajamos en DAZZSOFT: un proceso transparente de 5 pasos con sprints cortos, Scrum y comunicación constante.",
};

const steps = [
  {
    title: "Descubrimiento",
    description:
      "Entendemos tu negocio, tus procesos y los objetivos que quieres alcanzar. Antes de proponer una solución, mapeamos cómo opera realmente tu equipo hoy: qué sistemas usas, dónde se pierde tiempo y qué resultado esperas ver.",
  },
  {
    title: "Diseño",
    description:
      "Prototipamos la experiencia y la arquitectura antes de escribir código de producción. Esto nos permite validar contigo el alcance y detectar ajustes cuando todavía son rápidos y económicos de hacer.",
  },
  {
    title: "Desarrollo ágil",
    description:
      "Trabajamos en sprints cortos con Scrum y entregas frecuentes que puedes probar. En lugar de esperar meses para ver resultados, revisas avances funcionales desde las primeras semanas del proyecto.",
  },
  {
    title: "Pruebas y calidad",
    description:
      "Cada entrega pasa por pruebas antes de llegar a producción, para asegurar fiabilidad y rendimiento. La calidad no es un paso final: se revisa en cada sprint.",
  },
  {
    title: "Lanzamiento y soporte",
    description:
      "Desplegamos, monitoreamos y seguimos mejorando contigo. El lanzamiento no es el final de la relación: acompañamos el crecimiento del sistema con mantenimiento y nuevas funcionalidades.",
  },
];

const whyScrum = [
  {
    icon: Repeat,
    title: "Sprints cortos",
    description:
      "Dividimos el proyecto en ciclos breves para que el avance sea visible y medible desde el inicio.",
  },
  {
    icon: PlayCircle,
    title: "Demos frecuentes",
    description:
      "Al final de cada sprint ves funcionalidad real en funcionamiento, no solo un reporte de avance.",
  },
  {
    icon: MessageSquare,
    title: "Comunicación constante",
    description:
      "Mantenemos contacto continuo contigo durante todo el proyecto, sin sorpresas de último momento.",
  },
];

export default function MetodologiaPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Nosotros", href: "/nosotros" },
          { label: "Metodología" },
        ]}
        eyebrow="Cómo trabajamos"
        title={
          <>
            De la idea a producción,{" "}
            <span className="grad">en sprints cortos</span>
          </>
        }
        description="Un proceso transparente: sabes en qué estamos trabajando y qué viene después."
      />

      <section className="relative px-6 pb-20 lg:pb-28 mt-4">
        <div className="mx-auto max-w-6xl">
          <div className="relative">
            <div className="absolute left-[23px] top-0 h-full w-px bg-gradient-to-b from-primary via-primary-soft to-transparent lg:left-0 lg:top-[23px] lg:h-px lg:w-full lg:bg-gradient-to-r" />

            <div role="list" className="grid gap-10 lg:grid-cols-5 lg:gap-6">
              {steps.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.1} role="listitem">
                  <div className="relative flex gap-6 lg:flex-col lg:gap-0">
                    <div className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-primary-soft/50 bg-ink-900 font-mono text-sm font-bold text-primary-soft shadow-[0_0_24px_hsl(var(--primary-soft)/.35)]">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="lg:mt-6">
                      <h3 className="font-display text-xl font-bold">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-mist">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 pb-24 lg:pb-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-10 text-center">
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              Por qué trabajamos con <span className="grad">Scrum</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-mist">
              Scrum es el marco que sostiene nuestros sprints: nos ayuda a
              mantener el ritmo de entrega, mostrar avances reales con
              frecuencia y conversar contigo de forma continua a lo largo del
              proyecto.
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {whyScrum.map(({ icon: Icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card h-full p-7">
                  <Icon className="h-7 w-7 text-primary-soft" />
                  <h3 className="mt-5 font-display text-lg font-bold">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    {description}
                  </p>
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
