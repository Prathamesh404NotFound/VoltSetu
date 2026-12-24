import { Zap, MapPin, LayoutGrid, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const FEATURES = [
  {
    icon: Zap,
    title: "Real-Time Charging Discovery",
    subtitle: "Find nearby access faster",
  },
  {
    icon: MapPin,
    title: "Smart Route Planning",
    subtitle: "Plan stops along your journey",
  },
  {
    icon: LayoutGrid,
    title: "Wider Charging Access",
    subtitle: "Stations, plugs & local hosts",
  },
  {
    icon: TrendingUp,
    title: "Charging Partner Opportunities",
    subtitle: "Turn space into extra income",
  },
];

export default function HeroFeatureStrip() {
  return (
    <section
      aria-label="Core ChargePush capabilities"
      className="relative z-20 bg-[#FAFAFC] border-y border-[#E2E6ED]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-7 sm:py-9">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-4 lg:gap-0">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col items-center text-center px-3 sm:px-6 transition-colors ${
                  index !== 0 ? "lg:border-l lg:border-[#DCE2EB]" : ""
                }`}
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#EEF0F4] group-hover:bg-[#0878FF] text-[#111318] group-hover:text-white flex items-center justify-center mb-3 transition-all duration-300 group-hover:-translate-y-0.5 shadow-xs group-hover:shadow-[0_10px_24px_-8px_rgba(8,120,255,0.55)]">
                  <Icon className="w-[19px] h-[19px]" strokeWidth={2} />
                </div>
                <h3 className="font-display font-semibold text-[13.5px] sm:text-[15px] text-[#111318] leading-snug tracking-tight max-w-[180px]">
                  {feature.title}
                </h3>
                <p className="text-[11.5px] sm:text-[12.5px] text-[#646E80] mt-1 leading-snug">
                  {feature.subtitle}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
