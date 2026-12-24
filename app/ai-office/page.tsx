import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  CheckCircle2,
  Gamepad2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero, Reveal, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "AI Office — Oficina virtual de agentes de IA | DAZZSOFT",
  description:
    "AI Office es la oficina virtual de DAZZSOFT donde el equipo humano y 10 agentes de inteligencia artificial gestionan proyectos, tareas y entregables de forma colaborativa.",
};

const OFFICE_URL = "https://office.dazzsoft.com";

const features = [
  {
    icon: BrainCircuit,
    title: "Agentes de IA con un rol claro",
    description:
      "Cada agente tiene una especialidad, instrucciones propias y memoria permanente. Atlas, el director, recibe cada instrucción y la delega al agente que mejor la resuelve.",
  },
  {
    icon: ShieldCheck,
    title: "Una persona siempre decide",
    description:
      "Los agentes redactan, analizan y proponen, pero las acciones importantes pasan por una bandeja de aprobaciones. Nada se ejecuta en producción sin el visto bueno del equipo.",
  },
  {
    icon: Gamepad2,
    title: "Una oficina que se puede recorrer",
    description:
      "Además de los paneles clásicos, la oficina tiene un modo en pixel art: caminas con tu personaje, hablas con los agentes y apruebas sus solicitudes en persona.",
  },
];

const agents = [
  { name: "Atlas", role: "Director de Operaciones de Inteligencia Artificial" },
  { name: "Orion", role: "Ingeniero DevOps e Infraestructura" },
  { name: "CodeX", role: "Ingeniero de Desarrollo de Software" },
  { name: "Nova", role: "Analista de Proyectos y Requerimientos" },
  { name: "Nexus", role: "Arquitecto de Software" },
  { name: "Sentinel", role: "Analista de Calidad y Pruebas" },
  { name: "Pulse", role: "Analista de Soporte e Incidencias" },
  { name: "Ledger", role: "Asistente de Contabilidad" },
  { name: "FinOps", role: "Analista Financiero" },
  { name: "Vector", role: "Analista Comercial y de Compras" },
];

const humanTeam = [
  { name: "Bryan Navarrete", role: "CEO / Director Ejecutivo", area: "Dirección General" },
  { name: "John Navarrete", role: "CTO / Director de Tecnología", area: "Dirección de Tecnología" },
  { name: "Erick Gilbert", role: "COO / Director de Operaciones", area: "Operaciones" },
  { name: "Mateo Parraga", role: "Ingeniero de Desarrollo de Software", area: "Desarrollo de Software" },
  { name: "Israel Toala", role: "Ingeniero de Desarrollo de Software", area: "Desarrollo de Software" },
  { name: "Joselyn Cardona", role: "Contadora General", area: "Contabilidad" },
  { name: "Catalina Rivas", role: "Administrativo", area: "Administración" },
  { name: "Joselyn Andrade", role: "Administrativo", area: "Administración" },
];

const screens = [
  {
    src: "/images/projects/ai-office-dashboard.webp",
    width: 2698,
    height: 1562,
    url: "office.dazzsoft.com/panel",
    alt: "Centro de operaciones de AI Office con agentes activos, tareas en curso, aprobaciones pendientes y tarjetas de cada agente",
    eyebrow: "Centro de operaciones",
    title: "Quién trabaja, qué avanza y qué necesita tu decisión",
    description:
      "El panel muestra de un vistazo el estado de cada agente, las tareas en curso, las que esperan aprobación y los resultados ya disponibles.",
    points: [
      "Estado y progreso de cada agente en tiempo real",
      "Tareas en cola, en pausa o esperando aprobación",
      "Historial de resultados entregados",
    ],
  },
  {
    src: "/images/projects/ai-office-agent.webp",
    width: 2696,
    height: 1558,
    url: "office.dazzsoft.com/agentes/atlas",
    alt: "Ficha del agente Atlas con sus especialidades, agentes con los que colabora, tareas recientes e historial de actividades",
    eyebrow: "Perfil de cada agente",
    title: "Especialistas que colaboran entre sí",
    description:
      "Cada agente tiene su ficha con especialidades, los compañeros con los que colabora, sus tareas recientes y el historial de lo que ha entregado.",
    points: [
      "Especialidades e instrucciones propias",
      "Memoria permanente entre tareas",
      "Asignación directa de tareas a un agente",
    ],
  },
  {
    src: "/images/projects/ai-office-projects.webp",
    width: 2696,
    height: 1558,
    url: "office.dazzsoft.com/proyectos",
    alt: "Diagrama de Gantt de un proyecto en AI Office con sprints, actividades, dependencias y responsables humanos y agentes",
    eyebrow: "Gestión de proyectos",
    title: "Sprints, Gantt y entregables con dependencias",
    description:
      "Los proyectos se planifican por sprints. Cada actividad tiene responsable, humano o agente, y se conecta con las demás en un Gantt por días o semanas.",
    points: [
      "Planificación, tablero, Gantt y entregables",
      "Pull requests y cambios de base ligados al proyecto",
      "Resumen semanal automático del avance",
    ],
  },
  {
    src: "/images/projects/ai-office-tasks.webp",
    width: 2696,
    height: 1548,
    url: "office.dazzsoft.com/tareas",
    alt: "Pantalla de tareas de AI Office con el formulario para dar una nueva instrucción al equipo y la lista de tareas con estado y prioridad",
    eyebrow: "Tareas e instrucciones",
    title: "Das una instrucción y el equipo se organiza",
    description:
      "Escribe lo que necesitas en lenguaje natural. El director lo convierte en tareas, las reparte y tú controlas cada una: iniciar, pausar, reanudar, cancelar o reiniciar.",
    points: [
      "Instrucciones en lenguaje natural",
      "Tareas de código en ramas con su pull request",
      "Prioridad, responsable y progreso de cada tarea",
    ],
  },
  {
    src: "/images/projects/ai-office-labs.webp",
    width: 2700,
    height: 1570,
    url: "office.dazzsoft.com/laboratorio",
    alt: "Laboratorio de AI Office con servicios fijos y ambientes de prueba aislados para los agentes",
    eyebrow: "Laboratorio",
    title: "Ambientes de prueba aislados para los agentes",
    description:
      "Los agentes autorizados piden ambientes de prueba desde sus tareas para validar cambios sin tocar producción. Crear o eliminar uno necesita tu aprobación.",
    points: [
      "Ambientes aislados con correo y bases de prueba",
      "Logs, pausa y eliminación desde la oficina",
      "Cada ambiente nuevo requiere aprobación",
    ],
  },
];

function BrowserFrame({
  src,
  alt,
  url,
  width,
  height,
  priority,
}: {
  src: string;
  alt: string;
  url: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-brand-grad opacity-20 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-ink-800 shadow-2xl">
        <div className="flex items-center gap-2 border-b border-primary/15 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 flex-1 truncate rounded-md bg-ink-900 px-3 py-1 font-mono text-xs text-mist">
            {url}
          </span>
        </div>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function AiOfficePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Productos", href: "/productos" },
          { label: "AI Office" },
        ]}
        eyebrow="Producto propio · Inteligencia artificial"
        title={
          <>
            <span className="grad">AI Office</span>, la oficina virtual de
            agentes
          </>
        }
        description="Donde el equipo de DAZZSOFT y 10 agentes de inteligencia artificial gestionan proyectos y trabajan juntos cada día."
      />

      {/* Intro + oficina virtual */}
      <section className="relative mt-4 overflow-hidden px-6 pb-24 lg:pb-32">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[100px]" />

        <div className="relative mx-auto grid max-w-6xl items-start gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-5">
            {features.map(({ icon: Icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card h-full p-6">
                  <div className="flex gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-primary-soft/30 bg-primary-soft/10">
                      <Icon className="h-5 w-5 text-primary-soft" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-mist">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.3} className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Link href="/contacto" className="btn-grad group">
                Quiero IA en mi equipo
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href={OFFICE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Ingresar a la oficina
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="relative">
            <BrowserFrame
              src="/images/projects/ai-office-office.webp"
              alt="Oficina virtual de AI Office en pixel art: el equipo y los agentes en sus escritorios, con Atlas saludando en un cuadro de diálogo"
              url="office.dazzsoft.com/oficina"
              width={2692}
              height={1570}
              priority
            />
          </Reveal>
        </div>
      </section>

      {/* Equipo: agentes + humanos */}
      <section className="relative overflow-hidden px-6 pb-24 lg:pb-32">
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="El equipo"
            title={
              <>
                Personas y agentes, <span className="grad">un solo equipo</span>
              </>
            }
            description="Diez agentes de IA cubren desarrollo, infraestructura, calidad, soporte, finanzas y compras. Ocho personas dirigen, revisan y aprueban su trabajo."
          />

          <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
            <Reveal className="min-w-0">
              <div className="card h-full p-7">
                <div className="flex items-center gap-3">
                  <BrainCircuit className="h-5 w-5 text-primary-soft" />
                  <h3 className="font-display text-xl font-bold">
                    Agentes de IA
                  </h3>
                  <span className="ml-auto font-mono text-xs text-mist-dim">
                    10 agentes
                  </span>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {agents.map((a) => (
                    <li
                      key={a.name}
                      className="flex items-center gap-3 rounded-xl border border-primary/15 bg-ink-900/60 p-3"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-grad font-mono text-xs font-bold text-white">
                        {a.name.slice(0, 2).toUpperCase()}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold">{a.name}</span>
                        <span className="block text-xs leading-snug text-mist">
                          {a.role}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="min-w-0">
              <div className="card h-full p-7">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary-soft" />
                  <h3 className="font-display text-xl font-bold">
                    Equipo humano
                  </h3>
                  <span className="ml-auto font-mono text-xs text-mist-dim">
                    8 personas
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {humanTeam.map((p) => (
                    <li key={p.name} className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-primary-soft/30 bg-primary-soft/10 font-mono text-xs font-semibold text-primary-soft">
                        {initials(p.name)}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold">{p.name}</span>
                        <span className="block text-xs leading-snug text-mist">
                          {p.role} · {p.area}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Recorrido por pantallas */}
      <section className="relative overflow-hidden px-6 pb-24 lg:pb-32">
        <div className="pointer-events-none absolute -right-40 top-1/2 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />

        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="AI Office por dentro"
            title={
              <>
                Así trabajamos <span className="grad">con IA</span> cada día
              </>
            }
            description="Un recorrido por las herramientas que usa nuestro equipo para planificar, delegar y revisar el trabajo de los agentes."
          />

          <div className="space-y-24 lg:space-y-32">
            {screens.map((screen, i) => (
              <div
                key={screen.src}
                className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14"
              >
                <Reveal className={i % 2 === 1 ? "lg:order-2" : undefined}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-soft">
                    {screen.eyebrow}
                  </p>
                  <h3 className="mt-3 text-balance font-display text-2xl font-bold md:text-3xl">
                    {screen.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-mist">
                    {screen.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {screen.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-soft" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal
                  delay={0.1}
                  className={i % 2 === 1 ? "lg:order-1" : undefined}
                >
                  <BrowserFrame
                    src={screen.src}
                    alt={screen.alt}
                    url={screen.url}
                    width={screen.width}
                    height={screen.height}
                  />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Uso interno + CTA */}
      <section className="px-6 pb-24 lg:pb-32">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="card relative overflow-hidden p-8 text-center md:p-12">
              <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/25 blur-[90px]" />
              <div className="relative">
                <BadgeCheck className="mx-auto h-8 w-8 text-primary-soft" />
                <h2 className="mt-4 text-balance font-display text-3xl font-bold md:text-4xl">
                  Hoy es nuestra oficina.{" "}
                  <span className="grad">Mañana puede ser la tuya.</span>
                </h2>
                <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-mist">
                  AI Office es, por ahora, de uso interno de DAZZSOFT. La
                  construimos para mostrar lo que la inteligencia artificial
                  puede optimizar en un equipo de trabajo: menos tareas
                  repetitivas, proyectos mejor organizados y personas
                  concentradas en decidir. Si quieres algo así para tu empresa,
                  conversemos.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/contacto" className="btn-grad group">
                    Hablar con el equipo
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <Link href="/productos" className="btn-ghost">
                    Ver todos los productos
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
