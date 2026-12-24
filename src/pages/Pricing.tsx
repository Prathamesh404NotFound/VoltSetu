import { Link } from "react-router-dom";
import { CheckCircle, Sparkles, ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import PageHero from "@/components/landing/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import CTABanner from "@/components/CTABanner";
import { cn } from "@/lib/utils";
import SEO from "@/components/SEO";

const plans = [
  {
    name: "Standard AC",
    desc: "3.3kW 16A outlets",
    price: "₹8–15",
    unit: "/ hr (set by host)",
    features: ["Standard 16A socket access", "Community verified hosts", "Pay per session duration", "Direct host navigation"],
    highlighted: false,
    cta: "Find Standard Spot",
    href: "/spots",
  },
  {
    name: "Fast AC",
    desc: "7.4kW+ Level 2 charging",
    price: "₹15–30",
    unit: "/ hr (set by host)",
    features: ["High-speed AC charger", "Verified active outlet", "WhatsApp arrival alerts", "Detailed host reviews"],
    highlighted: true,
    cta: "Find Fast Charger",
    href: "/spots",
  },
  {
    name: "Roadside Rescue",
    desc: "Urgent SOS charging window",
    price: "Host rate",
    unit: " (no surge markup)",
    features: ["15-min priority booking window", "Nearest open host matching", "Direct host phone & WhatsApp", "National 112 backup fallback"],
    highlighted: false,
    cta: "Get Emergency Charge",
    href: "/rescue",
  },
];

const pricingFaqs = [
  { q: "Who sets the charging price?", a: "Hosts set their own prices based on their electricity costs and local demand. ChargePush provides recommended pricing guidelines." },
  { q: "What is ChargePush's platform fee?", a: "ChargePush charges a transparent platform fee on each transaction. This covers payment processing, host support, and platform operations." },
  { q: "Are there any hidden fees?", a: "Absolutely not. The price shown on the spot listing is the exact price you pay per charging duration. No registration fee, no membership charges." },
  { q: "How does the host receive payment?", a: "Hosts receive their earnings directly to their registered bank account or payout method." },
];

export default function Pricing() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#111318]">
      <SEO
        title="ChargePush Pricing — Transparent & Affordable EV Charging"
        description="Pay-per-use EV charging access starting at affordable rates. No subscriptions, no hidden fees. Understand our fair pricing model for both riders and hosts."
      />

      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Simple, <span className="text-[#0878FF]">transparent</span> pricing.
          </>
        }
        subtitle="Pay only for what you use. No subscriptions, no hidden fees. Find power, charge, and keep moving."
        align="center"
      />

      <section className="py-16 sm:py-20 bg-[#FAFAFC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={cn(
                  "relative rounded-[24px] p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between border",
                  plan.highlighted
                    ? "bg-[#111318] text-white border-[#232732] shadow-[0_28px_60px_-22px_rgba(17,19,24,0.45)]"
                    : "bg-white text-[#111318] border-[#E2E6ED] shadow-[0_14px_34px_-18px_rgba(17,19,24,0.12)]"
                )}
              >
                {plan.highlighted && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0878FF] text-white text-[11px] font-bold w-fit mb-4">
                    <Sparkles className="w-3 h-3" /> Recommended
                  </div>
                )}
                <div>
                  <h3 className={cn("font-display font-bold text-[22px] tracking-tight mb-1", plan.highlighted ? "text-white" : "text-[#111318]")}>
                    {plan.name}
                  </h3>
                  <p className={cn("text-[13px] mb-5", plan.highlighted ? "text-[#9CA6B8]" : "text-[#646E80]")}>
                    {plan.desc}
                  </p>
                  <div className={cn("p-4 rounded-2xl border mb-6", plan.highlighted ? "bg-white/5 border-white/10" : "bg-[#F4F6FA] border-[#E2E6ED]")}>
                    <span className={cn("font-display font-bold text-[34px] tracking-tight", plan.highlighted ? "text-white" : "text-[#111318]")}>
                      {plan.price}
                    </span>
                    <span className={cn("text-[12px] font-medium block mt-0.5", plan.highlighted ? "text-[#9CA6B8]" : "text-[#646E80]")}>
                      {plan.unit}
                    </span>
                  </div>
                  <ul className="space-y-3 mb-7">
                    {plan.features.map((f, fi) => (
                      <li key={fi} className={cn("flex items-center gap-2.5 text-[13.5px] font-medium", plan.highlighted ? "text-[#DFE4EE]" : "text-[#3A4150]")}>
                        <CheckCircle className="w-4 h-4 flex-shrink-0 text-[#0878FF]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={plan.href}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 w-full py-3 rounded-full font-semibold text-[14px] transition-all",
                    plan.highlighted
                      ? "bg-[#0878FF] hover:bg-[#0666DC] text-white shadow-[0_12px_28px_-8px_rgba(8,120,255,0.55)]"
                      : "bg-[#EEF0F4] hover:bg-[#E2E6EE] text-[#111318]"
                  )}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#EEF0F4] border-y border-[#E0E5EC]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF] mb-2">
              Example Breakdown
            </p>
            <h2 className="font-display font-bold text-[28px] sm:text-[36px] text-[#111318] tracking-[-0.03em]">
              Transparent Fee Split
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="p-6 rounded-[22px] bg-white border border-[#E2E6ED] text-center shadow-sm">
              <div className="text-[12.5px] font-medium text-[#646E80] mb-1.5">Rider Session</div>
              <div className="font-display font-bold text-[30px] text-[#0878FF] mb-1">₹10</div>
              <div className="text-[12px] text-[#646E80]">example charge session</div>
            </div>
            <div className="p-6 rounded-[22px] bg-white border border-[#E2E6ED] text-center shadow-sm">
              <div className="text-[12.5px] font-medium text-[#646E80] mb-1.5">Host Net Payout</div>
              <div className="font-display font-bold text-[30px] text-[#111318] mb-1">₹8.50</div>
              <div className="text-[12px] text-[#646E80]">85% of total payment</div>
            </div>
            <div className="p-6 rounded-[22px] bg-white border border-[#E2E6ED] text-center shadow-sm">
              <div className="text-[12.5px] font-medium text-[#646E80] mb-1.5">Platform Fee</div>
              <div className="font-display font-bold text-[30px] text-[#111318] mb-1">₹1.50</div>
              <div className="text-[12px] text-[#646E80]">15% platform fee</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAFAFC]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-[28px] sm:text-[34px] text-[#111318] tracking-[-0.03em]">
              Pricing FAQ
            </h2>
          </div>
          <div className="rounded-[24px] bg-white border border-[#E2E6ED] px-6 sm:px-8 py-2 shadow-sm">
            <FAQAccordion faqs={pricingFaqs} />
          </div>
        </div>
      </section>

      <CTABanner variant="dark" />
    </div>
  );
}
