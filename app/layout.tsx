import type React from "react";
import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import "./globals.css";
import { TrackingScripts } from "@/components/tracking-scripts";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dazzsoft.com"),
  title:
    "DAZZSOFT - Desarrollo de Software a Medida | Aplicaciones Web Personalizadas",
  description:
    "Empresa especializada en desarrollo de software a medida y aplicaciones web personalizadas. Creamos soluciones de software personalizado con metodologías ágiles Scrum. Servicios de diseño UI/UX, DevOps y automatizaciones RPA para empresas globales.",
  keywords: [
    "desarrollo de software a medida",
    "desarrollo de software",
    "aplicaciones web personalizadas",
    "software personalizado",
    "desarrollo ágil",
    "Scrum",
    "desarrollo web",
    "empresa de software",
    "soluciones de software",
    "DevOps",
    "automatización RPA",
    "desarrollo de software Ecuador",
    "software Ecuador",
  ],
  openGraph: {
    title: "DAZZSOFT - Desarrollo de Software a Medida",
    description:
      "Soluciones de software personalizadas con metodologías ágiles para empresas globales",
    type: "website",
    url: "https://www.dazzsoft.com",
    siteName: "DAZZSOFT",
    locale: "es_EC",
  },
  twitter: {
    card: "summary_large_image",
    title: "DAZZSOFT - Desarrollo de Software a Medida",
    description:
      "Soluciones de software personalizadas con metodologías ágiles para empresas globales",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${display.variable} ${mono.variable} bg-ink-900 text-white`}
    >
      <body className="font-sans antialiased">
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          richColors
          toastOptions={{
            classNames: {
              toast: "bg-ink-700 border border-primary/25 text-white shadow-lg",
              description: "text-mist",
            },
          }}
        />
        <Analytics />
        <TrackingScripts />
      </body>
    </html>
  );
}
