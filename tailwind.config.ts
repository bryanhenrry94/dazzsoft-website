/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Todos los colores leen las variables de app/globals.css (paleta Econtia).
      colors: {
        ink: {
          950: "hsl(var(--ink-950) / <alpha-value>)",
          900: "hsl(var(--ink-900) / <alpha-value>)",
          800: "hsl(var(--ink-800) / <alpha-value>)",
          700: "hsl(var(--ink-700) / <alpha-value>)",
          600: "hsl(var(--ink-600) / <alpha-value>)",
        },
        mist: {
          DEFAULT: "hsl(var(--mist) / <alpha-value>)",
          dim: "hsl(var(--mist-dim) / <alpha-value>)",
          light: "hsl(var(--foreground) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          strong: "hsl(var(--primary-strong) / <alpha-value>)",
          soft: "hsl(var(--primary-soft) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
        },
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        destructive: "hsl(var(--destructive) / <alpha-value>)",
        econtia: {
          DEFAULT: "hsl(var(--primary-strong) / <alpha-value>)",
          dark: "#017a91",
          light: "#e6f4f6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "brand-grad":
          "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--primary-soft)))",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        floatA: {
          "0%,100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(40px,30px)" },
        },
        floatB: {
          "0%,100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(-50px,-30px)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        gridDrift: {
          from: { backgroundPosition: "0 0" },
          to: { backgroundPosition: "56px 56px" },
        },
        pulseGlow: {
          "0%,100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
        dash: {
          to: { strokeDashoffset: "-24" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-fast": "marquee 25s linear infinite",
        "marquee-rev": "marquee-rev 45s linear infinite",
        floatA: "floatA 14s ease-in-out infinite",
        floatB: "floatB 18s ease-in-out infinite",
        floaty: "floaty 5s ease-in-out infinite",
        gridDrift: "gridDrift 8s linear infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
        blink: "blink 2.2s ease-in-out infinite",
        dash: "dash 1.2s linear infinite",
      },
    },
  },
  plugins: [],
};
