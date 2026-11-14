import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Contáctanos | DAZZSOFT",
  description:
    "Cuéntanos qué necesita tu empresa. Revisamos tu caso y te respondemos con una propuesta clara de alcance, tiempos y costo.",
};

export default function ContactoPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ContactSection />
      <Footer />
    </main>
  );
}
