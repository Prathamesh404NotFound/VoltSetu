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
    <div
      aria-label="Core ChargePush capabilities"
      className="w-full bg-[#FAFAFC] border-y border-[#E2E6ED]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-4 sm:py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-4 lg:gap-0">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex items-center gap-3 px-2 sm:px-5 ${
                  index !== 0 ? "lg:border-l lg:border-[#DCE2EB]" : ""
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-[#EEF0F4] group-hover:bg-[#0878FF] text-[#111318] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-200">
                  <Icon className="w-[17px] h-[17px]" strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-[13px] sm:text-[13.5px] text-[#111318] leading-snug tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-[11px] sm:text-[11.5px] text-[#646E80] leading-snug">
                    {feature.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
