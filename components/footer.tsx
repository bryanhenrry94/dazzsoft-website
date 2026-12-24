import Link from "next/link";
import type { SVGProps } from "react";
import { Bot, FileCode2, Instagram, Linkedin, Mail, MapPin, Phone, Receipt } from "lucide-react";
import { site } from "@/lib/site";

function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z" />
    </svg>
  );
}

const links = [
  { href: "/servicios", label: "Servicios" },
  { href: "/soluciones", label: "Soluciones" },
  { href: "/casos-de-exito", label: "Casos de éxito" },
  { href: "/blog", label: "Blog" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

const socials = [
  { href: site.social.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: site.social.instagram, label: "Instagram", icon: Instagram },
  { href: site.social.tiktok, label: "TikTok", icon: TikTokIcon },
];

const legalBits = [
  site.legalName,
  site.ruc && `RUC ${site.ruc}`,
  site.foundedYear && `Desde ${site.foundedYear}`,
].filter(Boolean);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-primary/15 bg-ink-950">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-grad font-display font-bold text-ink-950">
                D
              </span>
              <span className="font-display font-bold tracking-[0.12em] text-white">
                DAZZ<span className="grad">SOFT</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
              Desarrollo de software a medida, automatización y productos digitales para empresas que quieren crecer.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-primary/20 text-mist transition-all hover:border-transparent hover:bg-brand-grad hover:text-ink-950"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist-dim">Navegación</h3>
            <ul className="mt-4 space-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-mist transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist-dim">Productos</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/econtia" className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-white">
                  <Receipt className="h-4 w-4 text-primary-soft" />
                  Econtia · Facturación y Contabilidad
                </Link>
              </li>
              <li>
                <Link href="/efirmex" className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-white">
                  <FileCode2 className="h-4 w-4 text-primary-soft" />
                  Efirmex · API de facturación SRI
                </Link>
              </li>
              <li>
                <Link href="/ai-office" className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-white">
                  <Bot className="h-4 w-4 text-primary-soft" />
                  AI Office · Agentes de IA
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist-dim">Contacto</h3>
            <div className="mt-4 space-y-2.5">
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-sm text-mist transition-colors hover:text-white">
                <Mail className="h-4 w-4 text-primary-soft" />
                {site.email}
              </a>
              <a href={site.phoneHref} className="flex items-center gap-2 text-sm text-mist transition-colors hover:text-white">
                <Phone className="h-4 w-4 text-primary-soft" />
                {site.phone}
              </a>
              <p className="flex items-start gap-2 text-sm text-mist">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-soft" />
                {site.address || site.city}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-primary/10 pt-8 text-xs text-mist-dim md:flex-row">
          <p className="text-center md:text-left">
            &copy; {currentYear} {legalBits.join(" · ").replace(/\.$/, "")}. Todos los derechos reservados.
          </p>
          <Link href="/privacidad" className="transition-colors hover:text-white">
            Política de privacidad
          </Link>
        </div>
      </div>

      {/* Marca gigante decorativa */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none text-center font-display text-[22vw] font-bold leading-[0.8] tracking-tighter text-transparent [-webkit-text-stroke:1px_hsl(var(--primary)/.15)]"
      >
        DAZZSOFT
      </div>
    </footer>
  );
}
