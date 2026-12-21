"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { sendContactEmail } from "@/app/actions/mail";
import { Eyebrow, GlowBackdrop, Reveal } from "@/components/ui/primitives";
import { site, whatsappUrl } from "@/lib/site";
import { trackLead } from "@/lib/tracking";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
};
const empty: Fields = { name: "", email: "", phone: "", company: "", service: "", message: "" };
type Errors = Partial<Record<keyof Fields, string>>;

const serviceOptions = [
  "Software a medida / ERP",
  "Automatización RPA",
  "Sitio o aplicación web",
  "Diseño UI/UX",
  "DevOps & Cloud",
  "Consultoría tecnológica",
  "Econtia (facturación y contabilidad)",
  "Efirmex (API de facturación electrónica)",
  "Aún no lo sé",
];

const contactInfo = [
  { icon: Mail, title: "Email", value: site.email, link: `mailto:${site.email}` },
  { icon: Phone, title: "Teléfono", value: site.phone, link: site.phoneHref },
  {
    icon: MapPin,
    title: "Ubicación",
    value: site.address || site.city,
    link: null,
  },
];

const inputCls =
  "w-full rounded-xl border border-primary/20 bg-ink-900/70 px-4 py-3 text-sm text-white placeholder:text-mist-dim outline-none transition-colors focus:border-primary-soft/70 focus:ring-2 focus:ring-primary-soft/20";

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-mist-light">
        {label}
        {optional && <span className="ml-1 text-xs font-normal text-mist-dim">(opcional)</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export function ContactSection() {
  const [formData, setFormData] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Errors = {};
    if (!formData.name.trim()) newErrors.name = "El nombre es requerido";
    if (!formData.email.trim()) newErrors.email = "El correo es requerido";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Ingresa un correo válido";
    if (!formData.message.trim()) newErrors.message = "Cuéntanos brevemente qué necesitas";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const result = await sendContactEmail(formData);
      if (result.success) {
        trackLead("form");
        toast.success("Mensaje enviado exitosamente.", {
          description: site.responseTime || "Nos pondremos en contacto contigo muy pronto.",
        });
        setFormData(empty);
      } else {
        toast.error("Error al enviar el mensaje.", {
          description: "Por favor, intenta nuevamente o escríbenos por WhatsApp.",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Error al enviar el mensaje.", {
        description: "Por favor, intenta nuevamente o escríbenos por WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const update =
    (key: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setFormData({ ...formData, [key]: e.target.value });
      if (errors[key]) setErrors({ ...errors, [key]: undefined });
    };

  return (
    <section id="contact" className="relative overflow-hidden px-6 pb-24 pt-36 lg:pb-32">
      <GlowBackdrop />

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-16 flex flex-col items-center text-center">
          <Eyebrow tone="primary-soft">Hablemos</Eyebrow>
          <h2 className="mt-6 max-w-4xl text-balance font-display text-[clamp(2.4rem,6vw,4.75rem)] font-bold leading-[1] tracking-tight">
            Cuéntanos qué necesita <span className="grad">tu empresa</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-mist">
            Revisamos tu caso y te respondemos con una propuesta clara de alcance, tiempos y
            costo. Sin compromiso.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-6 md:p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <Field id="name" label="Nombre completo" error={errors.name}>
                  <input
                    id="name"
                    autoComplete="name"
                    placeholder="Juan Pérez"
                    value={formData.name}
                    onChange={update("name")}
                    className={cn(inputCls, errors.name && "border-red-500")}
                  />
                </Field>
                <Field id="email" label="Correo electrónico" error={errors.email}>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="juan@empresa.com"
                    value={formData.email}
                    onChange={update("email")}
                    className={cn(inputCls, errors.email && "border-red-500")}
                  />
                </Field>
                <Field id="phone" label="WhatsApp / Teléfono" optional>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+593 99 999 9999"
                    value={formData.phone}
                    onChange={update("phone")}
                    className={inputCls}
                  />
                </Field>
                <Field id="company" label="Empresa" optional>
                  <input
                    id="company"
                    autoComplete="organization"
                    placeholder="Nombre de tu empresa"
                    value={formData.company}
                    onChange={update("company")}
                    className={inputCls}
                  />
                </Field>
              </div>

              <Field id="service" label="¿En qué te podemos ayudar?" optional>
                <select
                  id="service"
                  value={formData.service}
                  onChange={update("service")}
                  className={cn(inputCls, "appearance-none", !formData.service && "text-mist-dim")}
                >
                  <option value="">Selecciona un servicio</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s} className="text-white">
                      {s}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="message" label="Mensaje" error={errors.message}>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Ej.: Necesitamos un sistema para controlar inventario y facturar desde varias sucursales…"
                  value={formData.message}
                  onChange={update("message")}
                  className={cn(inputCls, "resize-none", errors.message && "border-red-500")}
                />
              </Field>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button type="submit" disabled={isSubmitting} className="btn-grad group flex-1">
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-950 border-t-transparent" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar mensaje
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLead("whatsapp")}
                  className="btn-ghost flex-1"
                >
                  <MessageCircle className="h-4 w-4 text-[#25d366]" />
                  Escribir por WhatsApp
                </a>
              </div>

              <p className="text-xs leading-relaxed text-mist-dim">
                Al enviar este formulario aceptas que usemos tus datos solo para responder tu
                solicitud, según nuestra{" "}
                <Link href="/privacidad" className="text-mist underline underline-offset-2 hover:text-white">
                  política de privacidad
                </Link>
                .
              </p>
            </form>
          </Reveal>

          <div className="space-y-4">
            {site.responseTime && (
              <Reveal>
                <div className="card flex items-center gap-4 border-primary-soft/30 bg-primary-soft/[0.06] p-5">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-grad">
                    <Clock className="h-5 w-5 text-ink-950" />
                  </div>
                  <p className="font-semibold">{site.responseTime}</p>
                </div>
              </Reveal>
            )}
            {contactInfo.map(({ icon: Icon, title, value, link }, i) => {
              const content = (
                <>
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary-soft/30 bg-primary-soft/10 transition-colors group-hover:bg-brand-grad">
                    <Icon className="h-5 w-5 text-primary-soft transition-colors group-hover:text-ink-950" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist-dim">
                      {title}
                    </div>
                    <div className="mt-1 break-words font-semibold">{value}</div>
                  </div>
                </>
              );
              return (
                <Reveal key={title} delay={0.1 + i * 0.08}>
                  {link ? (
                    <a href={link} className="card card-hover group flex items-center gap-4 p-5">
                      {content}
                    </a>
                  ) : (
                    <div className="card group flex items-center gap-4 p-5">{content}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
