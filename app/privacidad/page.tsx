import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad | DAZZSOFT",
  description:
    "Cómo DAZZSOFT recopila, usa y protege los datos personales que nos envías a través de este sitio web.",
};

// Texto base. Revísalo con tu asesor legal antes de publicarlo.
const sections = [
  {
    title: "1. Responsable del tratamiento",
    body: [
      `${site.legalName}${site.ruc ? `, con RUC ${site.ruc}` : ""}, con domicilio en ${
        site.address || site.city
      }, es responsable del tratamiento de los datos personales recopilados en este sitio web.`,
      `Para cualquier consulta sobre tus datos puedes escribirnos a ${site.email}.`,
    ],
  },
  {
    title: "2. Datos que recopilamos",
    body: [
      "Cuando completas el formulario de contacto recopilamos tu nombre, correo electrónico y, si decides proporcionarlos, tu número de teléfono o WhatsApp, el nombre de tu empresa, el servicio de interés y el contenido de tu mensaje.",
      "También recopilamos datos de navegación anónimos y agregados (páginas visitadas, dispositivo, origen de la visita) mediante herramientas de analítica y, cuando corresponda, píxeles de medición de campañas publicitarias.",
    ],
  },
  {
    title: "3. Finalidad",
    body: [
      "Usamos tus datos únicamente para responder tu solicitud, preparar propuestas comerciales y dar seguimiento a la conversación que iniciaste con nosotros.",
      "Los datos de navegación se usan para mejorar el sitio y medir la efectividad de nuestras campañas. No vendemos ni cedemos tus datos personales a terceros con fines comerciales.",
    ],
  },
  {
    title: "4. Base legal y conservación",
    body: [
      "Tratamos tus datos con base en tu consentimiento, otorgado al enviar el formulario, conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador.",
      "Conservamos la información durante el tiempo necesario para atender tu solicitud y mantener la relación comercial, o hasta que solicites su eliminación.",
    ],
  },
  {
    title: "5. Encargados del tratamiento",
    body: [
      "Para operar el sitio utilizamos proveedores que pueden procesar datos en nuestro nombre, como servicios de alojamiento web, envío de correo electrónico y analítica. Estos proveedores solo tratan los datos para prestarnos el servicio.",
    ],
  },
  {
    title: "6. Tus derechos",
    body: [
      `Puedes solicitar el acceso, rectificación, actualización, eliminación, oposición o portabilidad de tus datos, así como revocar tu consentimiento, escribiendo a ${site.email}. Responderemos dentro de los plazos establecidos por la ley.`,
    ],
  },
  {
    title: "7. Cambios a esta política",
    body: [
      "Podemos actualizar esta política para reflejar cambios legales o en nuestros servicios. La versión vigente estará siempre publicada en esta página.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>

        <h1 className="mt-10 font-display text-4xl font-bold tracking-tight md:text-5xl">
          Política de <span className="grad">privacidad</span>
        </h1>
        <p className="mt-4 text-mist">
          En {site.name} protegemos la información que nos confías. Aquí explicamos qué datos
          recopilamos, para qué los usamos y cómo puedes ejercer tus derechos.
        </p>

        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-xl font-bold">{s.title}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-3 leading-relaxed text-mist">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
