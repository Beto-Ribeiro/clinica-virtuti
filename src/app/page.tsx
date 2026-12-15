import React from "react";
import { Header } from "@/components/layout/Header";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { HeroSection } from "@/components/sections/HeroSection";
import { PhotoMarqueeSection } from "@/components/sections/PhotoMarqueeSection";
import { SpecialtiesSection } from "@/components/sections/SpecialtiesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { IndicationsSection } from "@/components/sections/IndicationsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <PhotoMarqueeSection />
        <SpecialtiesSection />
        <AboutSection />
        <ExperienceSection />
        <DifferentialsSection />
        <TeamSection />
        <IndicationsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
