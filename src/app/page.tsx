import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ContractSection } from "@/components/sections/ContractSection";
import { CoverageSection } from "@/components/sections/CoverageSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FleetSection } from "@/components/sections/FleetSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { WarehouseSection } from "@/components/sections/WarehouseSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <StatsSection />
        <ServicesSection />
        <WarehouseSection />
        <IndustriesSection />
        <FleetSection />
        <ProcessSection />
        <WhyChooseSection />
        <CoverageSection />
        <ContractSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
