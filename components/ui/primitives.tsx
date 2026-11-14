"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Aparece suavemente al entrar en pantalla. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
} & Omit<HTMLMotionProps<"div">, "children">) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({
  children,
  tone = "primary",
  className,
}: {
  children: ReactNode;
  tone?: "primary" | "primary-soft";
  className?: string;
}) {
  return (
    <span className={cn("eyebrow", tone === "primary-soft" && "eyebrow-primary-soft", className)}>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "primary" | "primary-soft";
  align?: "center" | "left";
}) {
  return (
    <Reveal
      className={cn(
        "mb-14 flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start"
      )}
    >
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="max-w-3xl text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-mist">
          {description}
        </p>
      )}
    </Reveal>
  );
}

/** Fondo decorativo: cuadrícula + orbes con brillo. */
export function GlowBackdrop({
  className,
  grid = true,
}: {
  className?: string;
  grid?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="absolute -top-36 left-[8%] h-[520px] w-[520px] animate-floatA rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/.28),transparent_65%)] blur-[32px]" />
      <div className="absolute -bottom-44 right-[4%] h-[620px] w-[620px] animate-floatB rounded-full bg-[radial-gradient(circle,hsl(var(--primary-soft)/.18),transparent_65%)] blur-[36px]" />
      {grid && <div className="bg-grid mask-radial absolute inset-0 animate-gridDrift" />}
    </div>
  );
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export { whatsappUrl } from "@/lib/site";
