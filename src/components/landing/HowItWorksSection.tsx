import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, PlugZap, ArrowRight, Zap, Coffee, Smartphone, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import cardIndiaRoad from "@/assets/landing/card-india-road.webp";
import cardStandardPlug from "@/assets/landing/card-standard-plug.webp";
import cardChargingStation from "@/assets/landing/card-charging-station.webp";

interface StepItem {
  num: string;
  title: string;
  summary: string;
  detail: string;
  icon: typeof Compass;
  image: string;
  imageAlt: string;
  chips: { label: string; icon: typeof Zap }[];
  ctaLabel: string;
  ctaTo: string;
}

const STEPS: StepItem[] = [
  {
    num: "01",
    title: "Discover",
    summary: "Find charging opportunities and useful nearby services.",
    detail:
      "Browse dedicated charging stations, accessible local plug points, and helpful nearby stops offering seating, restrooms, or phone charging.",
    icon: Compass,
    image: cardIndiaRoad,
    imageAlt: "Electric motorcycle discovering charging along a city boulevard",
    chips: [
      { label: "Charging Stations", icon: Zap },
      { label: "Restroom & Seating", icon: Coffee },
      { label: "Phone Charging", icon: Smartphone },
    ],
    ctaLabel: "Explore Options",
    ctaTo: "/spots",
  },
  {
    num: "02",
    title: "Connect",
    summary: "Choose an appropriate charging option based on your needs.",
    detail:
      "Compare connector compatibility, facility type, and available amenities upfront so you can pick the stop that fits your ride.",
    icon: PlugZap,
    image: cardStandardPlug,
    imageAlt: "Clean accessible EV wall socket ready to connect",
    chips: [
      { label: "Clear Facility Type", icon: CheckCircle2 },
      { label: "Verified Hosts", icon: CheckCircle2 },
      { label: "Compatible Outlets", icon: PlugZap },
    ],
    ctaLabel: "Plan Your Route",
    ctaTo: "/route",
  },
  {
    num: "03",
    title: "Keep Moving",
    summary: "Get access to convenient charging opportunities and continue your journey.",
    detail:
      "Charge comfortably with less stress and get back on the road quickly — whether it is a daily city commute or a longer stretch.",
    icon: Zap,
    image: cardChargingStation,
    imageAlt: "Minimalist EV fast-charging pillar ready in an urban courtyard",
    chips: [
      { label: "Smooth Ride", icon: ArrowRight },
      { label: "Less Range Stress", icon: CheckCircle2 },
      { label: "Ready to Go", icon: Zap },
    ],
    ctaLabel: "Get Started",
    ctaTo: "/spots",
  },
];

export default function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STEPS[activeIndex];

  return (
    <section
      id="solutions"
      className="scroll-mt-14 lg:min-h-[100svh] flex items-center py-12 sm:py-14 lg:py-10 bg-[#EEF0F4] border-y border-[#E0E5EC]"
    >
      <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-7 sm:mb-9">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF]">
              How ChargePush Works
            </span>
            <span className="w-10 h-px bg-[#0878FF]/45" aria-hidden="true" />
          </div>
          <h2 className="font-display font-bold text-[28px] sm:text-[36px] lg:text-[42px] text-[#111318] leading-[1.08] tracking-[-0.03em]">
            Three simple steps to stay in motion.
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Interactive Steps Selector */}
          <div className="lg:col-span-6 flex flex-col justify-center gap-3" role="tablist" aria-label="How ChargePush works steps">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`step-panel-${step.num}`}
                  onClick={() => setActiveIndex(index)}
                  className={`group relative text-left w-full rounded-[20px] p-4 sm:p-5 border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] ${
                    isActive
                      ? "bg-white border-[#0878FF]/35 shadow-[0_18px_42px_-20px_rgba(17,19,24,0.16)]"
                      : "bg-[#F6F8FB] border-[#DFE4EC] hover:bg-white hover:border-[#CDD5E0]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cp-step-accent"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute left-0 top-4 bottom-4 w-[3.5px] rounded-r-full bg-[#0878FF]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <span
                      className={`font-display font-bold text-[13.5px] tracking-wider pt-0.5 transition-colors ${
                        isActive ? "text-[#0878FF]" : "text-[#838DA0]"
                      }`}
                    >
                      {step.num}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display font-bold text-[18px] sm:text-[20px] text-[#111318] tracking-tight">
                          {step.title}
                        </h3>
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? "bg-[#0878FF] text-white"
                              : "bg-[#EEF0F4] text-[#5B6475] group-hover:text-[#111318]"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                      </div>

                      <p className="text-[13.5px] sm:text-[14.5px] text-[#4C5566] mt-1 leading-relaxed">
                        {step.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="text-[13px] text-[#646E80] mt-2 leading-relaxed">
                              {step.detail}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Step Visual Panel */}
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[360px] lg:h-[400px] xl:h-[440px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.num}
                id={`step-panel-${current.num}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full min-h-[300px] sm:min-h-[360px] lg:h-full rounded-[24px] overflow-hidden border border-white/90 bg-white shadow-[0_24px_56px_-22px_rgba(17,19,24,0.22)]"
              >
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#111318]/85 via-[#111318]/25 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between p-5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.95] text-[11.5px] font-bold text-[#111318] shadow-sm">
                    <span className="text-[#0878FF]">{current.num}</span>
                    {current.title}
                  </span>
                </div>

                <div className="absolute bottom-0 inset-x-0 z-10 p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {current.chips.map((chip) => {
                      const ChipIcon = chip.icon;
                      return (
                        <span
                          key={chip.label}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11.5px] font-medium"
                        >
                          <ChipIcon className="w-3 h-3 text-[#42CFFF]" />
                          {chip.label}
                        </span>
                      );
                    })}
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <p className="font-display font-semibold text-[16px] sm:text-[18px] text-white leading-snug max-w-xs">
                      {current.summary}
                    </p>
                    <Link
                      to={current.ctaTo}
                      className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0878FF] hover:bg-[#0666DC] text-white text-[12.5px] font-semibold transition-colors shadow-lg"
                    >
                      {current.ctaLabel}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
