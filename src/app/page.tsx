import React from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { HeroSection } from "@/components/sections/HeroSection";
import { PhotoMarqueeSection } from "@/components/sections/PhotoMarqueeSection";
import { SpecialtiesSection } from "@/components/sections/SpecialtiesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TeamSection } from "@/components/sections/TeamSection";

const ExperienceSection = dynamic(() =>
  import("@/components/sections/ExperienceSection").then(
    (m) => m.ExperienceSection
  )
);
const DifferentialsSection = dynamic(() =>
  import("@/components/sections/DifferentialsSection").then(
    (m) => m.DifferentialsSection
  )
);
const FaqSection = dynamic(() =>
  import("@/components/sections/FaqSection").then((m) => m.FaqSection)
);
const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection)
);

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
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
