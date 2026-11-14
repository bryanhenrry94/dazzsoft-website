import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { ClientsSection } from "@/components/clients-section";
import { ProblemSection } from "@/components/problem-section";
import { SolutionNetworkSection } from "@/components/solution-network-section";
import { ServicesSection } from "@/components/services-section";
import { EcontiaSection } from "@/components/econtia-section";
import { ProcessSection } from "@/components/process-section";
import { WhyChooseUsSection } from "@/components/why-choose-us-section";
import { PortfolioSection } from "@/components/portfolio-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { AboutSection } from "@/components/about-section";
import { FaqSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import FloatingButton from "@/components/floatting-button";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ClientsSection />
      <ProblemSection />
      <SolutionNetworkSection />
      <ServicesSection />
      <EcontiaSection />
      <ProcessSection />
      <WhyChooseUsSection />
      <PortfolioSection />
      <TestimonialsSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
      <Footer />
      <FloatingButton />
    </main>
  );
}
