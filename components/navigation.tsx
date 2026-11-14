"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/#services", label: "Servicios" },
  { href: "/#econtia", label: "Econtia" },
  { href: "/#process", label: "Proceso" },
  { href: "/#portfolio", label: "Portafolio" },
  { href: "/#about", label: "Nosotros" },
  { href: "/#faq", label: "FAQ" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300",
        scrolled
          ? "border-primary/15 bg-ink-900/85"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-6 px-6 py-3.5">
        <Link href="/#home" className="flex items-center gap-2.5 text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-grad font-display text-[15px] font-bold text-ink-950">
            D
          </span>
          <span className="font-display text-base font-bold tracking-[0.12em]">
            DAZZ<span className="grad">SOFT</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-mist transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link href="/#contact" className="btn-grad hidden !px-5 !py-2.5 !text-sm lg:inline-flex">
          Cotizar proyecto
        </Link>

        <button
          className="text-mist transition-colors hover:text-white lg:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Abrir menú"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menú móvil */}
      <div
        className={cn(
          "overflow-hidden border-primary/15 bg-ink-900/95 transition-all duration-300 lg:hidden",
          isOpen ? "max-h-[420px] border-t opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-2.5 text-mist transition-colors hover:bg-ink-700 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="btn-grad mt-3 w-full"
            onClick={() => setIsOpen(false)}
          >
            Cotizar proyecto
          </Link>
        </div>
      </div>

      {/* Barra de progreso de scroll */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-brand-grad shadow-[0_0_12px_hsl(var(--primary-soft))]"
      />
    </motion.nav>
  );
}
