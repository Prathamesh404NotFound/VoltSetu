import { MapPin, Search, Navigation, QrCode, Zap, CreditCard, Star, Home, DollarSign, BadgeCheck, Users, TrendingUp, Wallet } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import PageHero from "@/components/landing/PageHero";
import CTABanner from "@/components/CTABanner";
import SEO from "@/components/SEO";

const riderSteps = [
  { icon: Search, title: "Find a Charge", desc: "Open ChargePush and search for nearby charging access from home hosts and charging spots." },
  { icon: MapPin, title: "Choose Your Spot", desc: "Compare nearby options, rates, distance, and outlet types." },
  { icon: Navigation, title: "Navigate", desc: "Get direct route directions to your selected charging spot." },
  { icon: QrCode, title: "Scan & Connect", desc: "Scan the host QR code or initiate session to start charging instantly." },
  { icon: Zap, title: "Charge", desc: "Plug in your EV two-wheeler and charge at the verified outlet." },
  { icon: CreditCard, title: "Pay", desc: "Pay digitally based on actual charging time. Transparent with zero hidden fees." },
  { icon: Star, title: "Rate & Continue", desc: "Rate your session host and continue your journey with confidence." },
];

const hostSteps = [
  { icon: Home, title: "Register as Host", desc: "Sign up on ChargePush Host and list your charging outlet details." },
  { icon: DollarSign, title: "Set Your Rates", desc: "Choose your session rate per 10 minutes and set your availability schedule." },
  { icon: BadgeCheck, title: "Get Verified", desc: "Complete identity and outlet safety verification." },
  { icon: Users, title: "Accept Requests", desc: "Nearby riders discover your charging spot, book, and charge." },
  { icon: TrendingUp, title: "Earn Revenue", desc: "Earn from usage every time a rider charges at your spot." },
  { icon: Wallet, title: "Receive Payouts", desc: "Track earnings live in your dashboard with direct payouts." },
];

function StepTimeline({ steps, accent }: { steps: typeof riderSteps; accent: "blue" | "dark" }) {
  return (
    <div className="space-y-3">
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <div
            key={i}
            className="flex gap-4 p-5 rounded-[20px] bg-white border border-[#E2E6ED] shadow-[0_10px_28px_-18px_rgba(17,19,24,0.12)] hover:border-[#C5D8F5] transition-colors"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                accent === "blue" ? "bg-[#0878FF] text-white" : "bg-[#111318] text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0878FF] mb-0.5">
                0{i + 1}
              </div>
              <h3 className="font-display font-bold text-[17px] text-[#111318] tracking-tight mb-1">
                {step.title}
              </h3>
              <p className="text-[13.5px] text-[#555F70] leading-relaxed">{step.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function HowItWorks() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#111318]">
      <SEO
        title="How ChargePush Works — Charge. Push. Go."
        description="Learn how to find charging spots, book sessions, and power your neighborhood as a partner on the ChargePush Network."
      />

      <PageHero
        eyebrow="How It Works"
        title={
          <>
            Simple steps to <span className="text-[#0878FF]">keep moving.</span>
          </>
        }
        subtitle="Charge. Push. Go. Transparent workflows built for both EV riders and local charging partners."
        align="center"
      />

      <section className="py-16 sm:py-20 bg-[#FAFAFC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <div className="mb-7">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0878FF]/10 text-[#0878FF] text-[12px] font-bold mb-3">
                  <Zap className="w-3.5 h-3.5" /> For Riders
                </span>
                <h2 className="font-display font-bold text-[26px] sm:text-[32px] text-[#111318] tracking-[-0.025em]">
                  Find, Charge, and Keep Moving
                </h2>
              </div>
              <StepTimeline steps={riderSteps} accent="blue" />
            </div>

            <div>
              <div className="mb-7">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111318] text-white text-[12px] font-bold mb-3">
                  <Home className="w-3.5 h-3.5" /> For Charging Partners
                </span>
                <h2 className="font-display font-bold text-[26px] sm:text-[32px] text-[#111318] tracking-[-0.025em]">
                  Power Your Neighborhood
                </h2>
              </div>
              <StepTimeline steps={hostSteps} accent="dark" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#EEF0F4] border-y border-[#E0E5EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF] mb-2">
            Trust &amp; Clarity
          </p>
          <h2 className="font-display font-bold text-[28px] sm:text-[36px] text-[#111318] tracking-[-0.03em] mb-3">
            Built on Trust
          </h2>
          <p className="text-[#4C5566] max-w-lg mx-auto mb-10 text-[15px]">
            Every interaction on ChargePush is designed to be safe, fair, and transparent.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: "Verified Identity", desc: "Hosts and riders go through identity verification." },
              { title: "Two-Way Ratings", desc: "Riders rate hosts and hosts rate riders after every session." },
              { title: "Transparent Rates", desc: "Exact costs shown upfront before booking. Zero surprises." },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-[22px] bg-white border border-[#E2E6ED] shadow-[0_12px_30px_-18px_rgba(17,19,24,0.12)] text-left"
              >
                <div className="text-[11px] font-bold text-[#0878FF] mb-2">0{i + 1}</div>
                <h3 className="font-display font-bold text-[18px] text-[#111318] mb-1.5">{item.title}</h3>
                <p className="text-[13.5px] text-[#555F70] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner variant="dark" />
    </div>
  );
}
