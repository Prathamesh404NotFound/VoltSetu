import { useState } from "react";
import { Home, DollarSign, Shield, Eye, ArrowRight, Sliders, ShieldCheck } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useAuth } from "@/components/Auth/AuthProvider";
import partnerEditorial from "@/assets/landing/partner-editorial.webp";
import PageHero from "@/components/landing/PageHero";
import FeatureCard from "@/components/FeatureCard";
import FAQAccordion from "@/components/FAQAccordion";
import CTABanner from "@/components/CTABanner";
import HostRegistrationModal from "@/components/HostRegistration/HostRegistrationModal";
import EarningsEstimator from "@/components/EarningsEstimator";
import GoogleLoginModal from "@/components/Auth/GoogleLoginModal";
import SEO from "@/components/SEO";

const steps = [
  { icon: Home, title: "LIST", desc: "Set up your charging spot and optional amenities." },
  { icon: ShieldCheck, title: "VERIFY", desc: "Complete required identity and outlet verification." },
  { icon: Sliders, title: "HOST", desc: "Choose availability and pricing on your schedule." },
  { icon: DollarSign, title: "EARN", desc: "Receive earnings from eligible charging sessions." },
];

const pillars = [
  { icon: Sliders, title: "Control", description: "Choose availability on your terms." },
  { icon: Eye, title: "Visibility", description: "Get discovered by riders looking for nearby charging." },
  { icon: Shield, title: "Trust", description: "Use verification and marketplace controls to manage access." },
  { icon: DollarSign, title: "Earnings", description: "Earn from eligible sessions based on actual usage." },
];

const hostFaqs = [
  { q: "What kind of outlet do I need?", a: "A standard 3-pin socket or dedicated charger is suitable for EV two-wheelers and vehicles. We review your setup during verification." },
  { q: "How does verification work?", a: "Your listing is reviewed before it is shown as verified to ensure safety and accuracy for riders." },
  { q: "Can I pause my listing?", a: "Yes. You can pause your listing at any time or set specific available hours so riders only request when you are open." },
  { q: "How do payouts work?", a: "Earnings from completed, eligible charging sessions are processed directly to your payout account." },
];

export default function BecomeHost() {
  useScrollReveal();
  const { user } = useAuth();
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleRegisterNow = () => {
    if (!user) {
      setShowLoginModal(true);
    } else {
      setShowRegistrationModal(true);
    }
  };

  const scrollToHowItWorks = () => {
    const el = document.getElementById("how-it-works");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#111318]">
      <SEO
        title="Become a ChargePush Partner — Earn From Your Space"
        description="Turn suitable charging access at your property or business into part of the ChargePush network. Control availability, set pricing, and earn from eligible charging sessions."
      />

      <PageHero
        eyebrow="Become a Charging Partner"
        title={
          <>
            Your space could power <span className="text-[#0878FF]">someone&apos;s journey.</span>
          </>
        }
        subtitle="List suitable charging facilities and optional rider amenities on ChargePush. Control availability and earn from eligible charging sessions."
        media={
          <div className="relative rounded-[26px] overflow-hidden border border-[#E2E6ED] shadow-[0_28px_64px_-24px_rgba(17,19,24,0.22)]">
            <img
              src={partnerEditorial}
              alt="Local charging partner standing beside a clean covered EV charging bay"
              width={1200}
              height={675}
              loading="eager"
              decoding="async"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3.5">
          <button
            type="button"
            onClick={handleRegisterNow}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.98] text-white font-semibold text-[15px] shadow-[0_14px_32px_-10px_rgba(8,120,255,0.58)] transition-all"
          >
            Become a Partner
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
          <button
            type="button"
            onClick={scrollToHowItWorks}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EEF0F4] border border-[#D4DBE6] text-[#111318] font-semibold text-[14.5px] transition-colors"
          >
            See How It Works
          </button>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20 bg-[#FAFAFC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF] mb-2">
              Why Partner With Us
            </p>
            <h2 className="font-display font-bold text-[28px] sm:text-[38px] text-[#111318] tracking-[-0.03em] mb-3">
              Built around your schedule.
            </h2>
            <p className="text-[#555F70] max-w-lg mx-auto text-[15px]">
              Join homeowners and local businesses building accessible neighborhood EV charging.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((f, i) => (
              <FeatureCard key={i} icon={f.icon} title={f.title} description={f.description} variant="default" />
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 py-16 sm:py-20 bg-[#EEF0F4] border-y border-[#E0E5EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF] mb-2">
              Simple Process
            </p>
            <h2 className="font-display font-bold text-[28px] sm:text-[38px] text-[#111318] tracking-[-0.03em]">
              How Hosting Works
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-[22px] border border-[#E2E6ED] p-6 shadow-[0_12px_30px_-18px_rgba(17,19,24,0.12)] hover:border-[#C5D8F5] transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0878FF] text-white flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0878FF] block mb-1">
                    0{i + 1}
                  </span>
                  <h3 className="font-display font-bold text-[19px] text-[#111318] mb-1.5">{step.title}</h3>
                  <p className="text-[13.5px] text-[#555F70] leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAFAFC]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF] mb-2">
              Earnings Estimate
            </p>
            <h2 className="font-display font-bold text-[28px] sm:text-[36px] text-[#111318] tracking-[-0.03em] mb-2">
              Estimated Session Calculator
            </h2>
            <p className="text-[#555F70] text-[14.5px]">
              Estimate potential revenue based on your chosen hourly/session rate and charging volume.
            </p>
          </div>
          <div className="rounded-[24px] bg-white border border-[#E2E6ED] p-4 sm:p-6 shadow-sm">
            <EarningsEstimator />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#EEF0F4] border-t border-[#E0E5EC]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-[28px] sm:text-[34px] text-[#111318] tracking-[-0.03em]">
              Partner FAQ
            </h2>
          </div>
          <div className="rounded-[24px] bg-white border border-[#E2E6ED] px-6 sm:px-8 py-2 shadow-sm">
            <FAQAccordion faqs={hostFaqs} />
          </div>
        </div>
      </section>

      <CTABanner
        variant="dark"
        title="Your power can keep someone moving."
        subtitle="Join verified hosts offering charging access on the ChargePush Network."
      />

      <HostRegistrationModal
        isOpen={showRegistrationModal}
        onClose={() => setShowRegistrationModal(false)}
      />
      <GoogleLoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </div>
  );
}
