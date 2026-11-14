/**
 * Datos de la empresa usados en todo el sitio.
 * Los campos vacíos ("") no se muestran: complétalos para que aparezcan.
 */
export const site = {
  name: "DAZZSOFT",
  legalName: "DAZZSOFT S.A.S.",
  ruc: "", // p. ej. "0999999999001"
  foundedYear: "", // p. ej. "2021"
  address: "", // dirección física completa
  city: "Guayaquil, Ecuador",
  email: "info@dazzsoft.com",
  phone: "+593 96 943 7708",
  phoneHref: "tel:+593969437708",
  whatsappNumber: "593969437708",
  /** Compromiso visible junto al formulario. Déjalo vacío para ocultarlo. */
  responseTime: "Te respondemos en menos de 24 horas hábiles.",
  /** Enlace a reseñas verificables (Google, Clutch…). Vacío = no se muestra. */
  reviewsUrl: "",
  social: {
    // Reemplaza por la página de empresa: https://www.linkedin.com/company/...
    linkedin: "https://www.linkedin.com/in/bryan-navarrete-2a8590228",
    instagram: "https://www.instagram.com/dazzsoft",
    tiktok: "https://www.tiktok.com/@dazzsoft",
  },
} as const;

export const whatsappUrl = (
  text = "Hola, me gustaría agendar una llamada para hablar sobre un proyecto."
) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
