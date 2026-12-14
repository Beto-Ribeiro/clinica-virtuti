import React from "react";
import { Header } from "@/components/layout/Header";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SpecialtiesSection } from "@/components/sections/SpecialtiesSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <AboutSection />
        <SpecialtiesSection />
        <ExperienceSection />
        <DifferentialsSection />
        <TeamSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
