/**
 * Eventos de conversión para campañas pagadas.
 * Solo se envían si los scripts de Google (gtag) o Meta (fbq) están cargados,
 * es decir, si configuraste sus variables de entorno (ver components/tracking-scripts.tsx).
 */
type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
  }
}

export type LeadSource = "form" | "whatsapp";

export function trackLead(source: LeadSource) {
  if (typeof window === "undefined") return;

  const adsSendTo = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION;
  window.gtag?.("event", "generate_lead", { method: source });
  if (adsSendTo) window.gtag?.("event", "conversion", { send_to: adsSendTo });

  window.fbq?.("track", source === "form" ? "Lead" : "Contact", { method: source });
}
