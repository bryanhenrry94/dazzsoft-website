import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { ClientsSection } from "@/components/clients-section";
import { ProblemSection } from "@/components/problem-section";
// import { SolutionNetworkSection } from "@/components/solution-network-section";
import { HowWeBuildSection } from "@/components/how-we-build-section";
import { ServicesSection } from "@/components/services-section";
import { ProductsSection } from "@/components/products-section";
import { WhyChooseUsSection } from "@/components/why-choose-us-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { ContactCtaSection } from "@/components/contact-cta-section";
import { Footer } from "@/components/footer";
import FloatingButton from "@/components/floatting-button";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ClientsSection />
      <ProductsSection />
      <ServicesSection />
      <HowWeBuildSection />
      <ProblemSection />
      {/* <SolutionNetworkSection /> */}
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactCtaSection />
      <Footer />
      <FloatingButton />
    </main>
  );
}
