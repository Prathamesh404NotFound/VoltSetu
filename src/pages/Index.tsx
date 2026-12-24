import { useState, lazy, Suspense } from "react";
import SEO from "@/components/SEO";
import HeroSection from "@/components/landing/HeroSection";

// Lazy-load below-the-fold sections & modal so the hero paints faster on initial load
const AboutSection = lazy(() => import("@/components/landing/AboutSection"));
const HowItWorksSection = lazy(() => import("@/components/landing/HowItWorksSection"));
const NetworkPartnersSection = lazy(() => import("@/components/landing/NetworkPartnersSection"));
const BecomePartnerSection = lazy(() => import("@/components/landing/BecomePartnerSection"));
const FinalCTASection = lazy(() => import("@/components/landing/FinalCTASection"));
const BookDemoModal = lazy(() => import("@/components/landing/BookDemoModal"));

const Index = () => {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ChargePush",
    url: "https://chargepush.vercel.app",
    logo: "https://chargepush.vercel.app/logo.png",
    email: "hello@chargepush.com",
    description:
      "ChargePush helps EV riders find nearby charging spots, plan routes with charging stops, and access emergency rescue charging while helping local partners earn from charging facilities and amenities.",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "ChargePush EV Charging Access Network",
    serviceType: "EV Charging Discovery, Route Planning, Partner Hosting & Emergency Rescue",
    provider: { "@type": "Organization", name: "ChargePush" },
    areaServed: { "@type": "Country", name: "India" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ChargePush Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Find EV Chargers",
            url: "https://chargepush.vercel.app/spots",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "EV Route Planner",
            url: "https://chargepush.vercel.app/route",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Become a Charging Partner",
            url: "https://chargepush.vercel.app/host",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Emergency EV Charging Rescue",
            url: "https://chargepush.vercel.app/rescue",
          },
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What services does ChargePush provide?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ChargePush offers nearby EV charger discovery, EV route planning with charging stops, emergency low-battery rescue charging discovery, and partner hosting for individuals and local businesses.",
        },
      },
      {
        "@type": "Question",
        name: "How can I become a ChargePush charging partner?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Homeowners and local businesses can list suitable charging facilities and optional rider amenities such as restrooms, seating, or phone charging through the Become a Partner page.",
        },
      },
      {
        "@type": "Question",
        name: "Can I plan an EV trip with charging stops?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use ChargePush Route Planner to discover available charging spots directly along your journey before your battery runs low.",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#FAFAFC] text-[#111318] overflow-x-clip">
      <SEO
        title="ChargePush — Find EV Chargers, Route Planner, Partner Hosting & Rescue"
        description="Find nearby EV chargers, plan EV routes with charging stops, access emergency rescue charging, or become a ChargePush charging partner. Charge. Push. Go."
        keywords="ChargePush, find EV chargers, EV charging spots India, EV route planner, emergency EV charging rescue, become EV charging partner, host EV charger, electric scooter charging"
        schema={[orgSchema, serviceSchema, faqSchema]}
      />

      {/* Hero + Infinite Right-to-Left BackgroundImageTrack + Motorcycle Showcase */}
      <HeroSection />

      {/* Below-the-fold sections load lazily to prioritize hero paint speed */}
      <Suspense fallback={<div className="min-h-[100svh] bg-[#FAFAFC]" aria-hidden="true" />}>
        <AboutSection />
      </Suspense>

      <Suspense fallback={<div className="min-h-[100svh] bg-[#EEF0F4]" aria-hidden="true" />}>
        <HowItWorksSection />
      </Suspense>

      <Suspense fallback={<div className="min-h-[100svh] bg-[#FAFAFC]" aria-hidden="true" />}>
        <NetworkPartnersSection />
      </Suspense>

      <Suspense fallback={<div className="min-h-[100svh] bg-[#EEF0F4]" aria-hidden="true" />}>
        <BecomePartnerSection onOpenDemo={() => setDemoModalOpen(true)} />
      </Suspense>

      <Suspense fallback={<div className="min-h-[380px] bg-[#FAFAFC]" aria-hidden="true" />}>
        <FinalCTASection onOpenDemo={() => setDemoModalOpen(true)} />
      </Suspense>

      {demoModalOpen && (
        <Suspense fallback={null}>
          <BookDemoModal
            isOpen={demoModalOpen}
            onClose={() => setDemoModalOpen(false)}
          />
        </Suspense>
      )}
    </main>
  );
};

export default Index;
