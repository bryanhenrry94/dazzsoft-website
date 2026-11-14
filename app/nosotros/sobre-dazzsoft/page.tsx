import type { Metadata } from "next";
import { Compass, Eye, Heart } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Sobre Dazzsoft | DAZZSOFT",
  description:
    "Conoce al equipo de DAZZSOFT: especialistas en desarrollo de software y automatización de procesos, basados en Guayaquil y trabajando con empresas en Ecuador y el exterior.",
};

const pillars = [
  {
    icon: Compass,
    title: "Nuestra misión",
    text: "Empoderar a las empresas con tecnología innovadora y automatización inteligente para maximizar su eficiencia operativa.",
  },
  {
    icon: Eye,
    title: "Nuestra visión",
    text: "Ser líderes en soluciones tecnológicas que transformen la manera en que las empresas operan y se conectan con sus clientes.",
  },
  {
    icon: Heart,
    title: "Nuestros valores",
    text: "Innovación, excelencia técnica, transparencia y compromiso con el éxito de nuestros clientes en cada proyecto.",
  },
];

const team = [
  { name: "Bryan Navarrete", role: "CEO & Founder" },
  { name: "Erick Gilbert", role: "IT Support & UI/UX Designer" },
  { name: "Mateo Párraga", role: "Web Developer" },
  { name: "Israel Toala", role: "Web Developer" },
  { name: "David Morocho", role: "RPA Developer" },
  { name: "Catalina Rivas", role: "Digital Marketing Specialist" },
  { name: "Youling Fun sang", role: "Project Management" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function SobreDazzsoftPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Nosotros", href: "/nosotros" },
          { label: "Sobre Dazzsoft" },
        ]}
        eyebrow="Sobre DAZZSOFT"
        title={
          <>
            Apasionados. Proactivos. <span className="grad">Expertos.</span>
          </>
        }
        description="Somos especialistas en desarrollo de software y automatización de procesos. Transformamos ideas en soluciones tecnológicas robustas que optimizan operaciones y aceleran el crecimiento empresarial."
      />

      <section className="relative px-6 pb-24 lg:pb-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto mb-16 max-w-3xl text-center">
            <p className="leading-relaxed text-mist">
              Somos un equipo con base en Guayaquil, Ecuador, que trabaja de forma remota con
              empresas tanto dentro del país como en el exterior. Combinamos desarrollo de
              software, automatización y diseño para construir soluciones que se adaptan a la
              forma en que cada cliente realmente opera.
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card h-full p-7">
                  <Icon className="h-7 w-7 text-primary-soft" />
                  <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 text-center">
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              El equipo detrás de tus proyectos
            </h3>
            <p className="mt-2 text-mist">
              Expertos en diversas áreas de la tecnología, listos para llevar tu proyecto al
              siguiente nivel.
            </p>
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {team.map((m, i) => (
              <Reveal
                key={m.name}
                delay={(i % 5) * 0.06}
                className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.667rem)] lg:w-[calc(25%-0.75rem)]"
              >
                <div className="card card-hover group h-full p-5 text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-primary/30 bg-ink-800 font-display text-lg font-bold text-primary-soft transition-all duration-300 group-hover:border-transparent group-hover:bg-brand-grad group-hover:text-ink-950">
                    {initials(m.name)}
                  </div>
                  <div className="mt-4 text-sm font-semibold">{m.name}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-mist">
                    {m.role}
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
