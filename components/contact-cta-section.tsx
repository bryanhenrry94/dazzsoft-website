"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Eyebrow, GlowBackdrop, Reveal } from "@/components/ui/primitives";
import { whatsappUrl } from "@/lib/site";
import { trackLead } from "@/lib/tracking";

export function ContactCtaSection() {
  return (
    <section className="relative overflow-hidden px-6 py-24 lg:py-32">
      <GlowBackdrop />

      <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <Eyebrow tone="primary-soft">Hablemos</Eyebrow>
        <h2 className="mt-6 max-w-2xl text-balance font-display text-[clamp(2.2rem,5.5vw,4rem)] font-bold leading-[1.05] tracking-tight">
          Cuéntanos qué necesita <span className="grad">tu empresa</span>
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">
          Revisamos tu caso y te respondemos con una propuesta clara de alcance, tiempos y costo.
          Sin compromiso.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="/contacto" className="btn-grad group">
            Cuéntanos tu proyecto
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLead("whatsapp")}
            className="btn-ghost"
          >
            <MessageCircle className="h-4 w-4 text-[#25d366]" />
            Escribir por WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}
