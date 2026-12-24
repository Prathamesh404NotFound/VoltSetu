import { useState } from "react";
import SEO from "@/components/SEO";
import HeroSection from "@/components/landing/HeroSection";
import HeroFeatureStrip from "@/components/landing/HeroFeatureStrip";
import AboutSection from "@/components/landing/AboutSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import NetworkPartnersSection from "@/components/landing/NetworkPartnersSection";
import BecomePartnerSection from "@/components/landing/BecomePartnerSection";
import FinalCTASection from "@/components/landing/FinalCTASection";
import BookDemoModal from "@/components/landing/BookDemoModal";

const Index = () => {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ChargePush",
    url: "https://chargepush.vercel.app",
    logo: "https://chargepush.vercel.app/logo.png",
    description:
      "ChargePush helps EV riders discover charging opportunities, plan their journeys, and keep moving while helping local people and businesses turn accessible charging facilities and useful services into additional income.",
  };

  return (
    <main className="min-h-screen bg-[#FAFAFC] text-[#111318] overflow-x-clip">
      <SEO
        title="ChargePush — Charge. Push. Go."
        description="ChargePush helps EV riders discover charging opportunities, plan their journeys, and keep moving. Become a Charging Partner and earn from your available space."
        schema={orgSchema}
      />

      {/* Hero + Infinite Right-to-Left Layered Card Track + Motorcycle Showcase */}
      <HeroSection />

      {/* 4-Item Editorial Feature Strip */}
      <HeroFeatureStrip />

      {/* Section A — About ChargePush */}
      <AboutSection />

      {/* Section B — Interactive 3-Step Flow */}
      <HowItWorksSection />

      {/* Section C — Charging Network & Local Partners (Access vs Amenities) */}
      <NetworkPartnersSection />

      {/* Section D — Become a Charging Partner */}
      <BecomePartnerSection onOpenDemo={() => setDemoModalOpen(true)} />

      {/* Section E — Final CTA & Brand Sign-off */}
      <FinalCTASection onOpenDemo={() => setDemoModalOpen(true)} />

      <BookDemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
      />
    </main>
  );
};

export default Index;
