"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/nav";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenMenu(null);
    setOpenMobileMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("click", onClickOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("click", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300",
        scrolled || openMenu
          ? "border-primary/15 bg-ink-900/90"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-6 px-6 py-3.5">
        <Link href="/" className="flex items-center gap-2.5 text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-grad font-display text-[15px] font-bold text-ink-950">
            D
          </span>
          <span className="font-display text-base font-bold tracking-[0.12em]">
            DAZZ<span className="grad">SOFT</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 text-sm font-medium lg:flex">
          {navItems.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => item.children && setOpenMenu(item.label)}
              onMouseLeave={() => item.children && setOpenMenu(null)}
            >
              {item.children ? (
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-full px-4 py-2 text-mist transition-colors hover:text-white"
                  aria-expanded={openMenu === item.label}
                  onClick={() =>
                    setOpenMenu((v) => (v === item.label ? null : item.label))
                  }
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      openMenu === item.label && "rotate-180"
                    )}
                  />
                </button>
              ) : (
                <Link
                  href={item.href}
                  className="rounded-full px-4 py-2 text-mist transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              )}

              {item.children && (
                <div
                  className={cn(
                    "absolute left-1/2 top-full z-10 w-[280px] -translate-x-1/2 pt-3 transition-all duration-200",
                    openMenu === item.label
                      ? "visible translate-y-0 opacity-100"
                      : "invisible -translate-y-1 opacity-0"
                  )}
                >
                  <div className="overflow-hidden rounded-2xl border border-primary/15 bg-ink-800/95 p-2 shadow-2xl backdrop-blur-md">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-xl px-4 py-2.5 text-sm text-mist transition-colors hover:bg-ink-700 hover:text-white"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <Link href="/contacto" className="btn-grad hidden !px-5 !py-2.5 !text-sm lg:inline-flex">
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
          "overflow-y-auto border-primary/15 bg-ink-900/95 transition-all duration-300 lg:hidden",
          isOpen ? "max-h-[calc(100vh-64px)] border-t opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {navItems.map((item) => (
            <div key={item.href}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-lg px-2 py-2.5 text-left text-mist transition-colors hover:bg-ink-700 hover:text-white"
                    aria-expanded={openMobileMenu === item.label}
                    onClick={() =>
                      setOpenMobileMenu((v) => (v === item.label ? null : item.label))
                    }
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        openMobileMenu === item.label && "rotate-180"
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-200",
                      openMobileMenu === item.label ? "max-h-96" : "max-h-0"
                    )}
                  >
                    <div className="ml-3 flex flex-col gap-1 border-l border-primary/15 py-1 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="rounded-lg px-2 py-2 text-sm text-mist transition-colors hover:bg-ink-700 hover:text-white"
                          onClick={() => setIsOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  href={item.href}
                  className="block rounded-lg px-2 py-2.5 text-mist transition-colors hover:bg-ink-700 hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <Link
            href="/contacto"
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
