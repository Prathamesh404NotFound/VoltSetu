import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, PlugZap, Store, Coffee, Smartphone } from "lucide-react";
import cardChargingStation from "@/assets/landing/card-charging-station.webp";
import cardStandardPlug from "@/assets/landing/card-standard-plug.webp";
import cardLocalBusiness from "@/assets/landing/card-local-business.webp";
import cardWaitingLounge from "@/assets/landing/card-waiting-lounge.webp";
import cardPhoneCharge from "@/assets/landing/card-phone-charge.webp";

interface NetworkItem {
  id: string;
  category: "Charging Access" | "Additional Services";
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: typeof Zap;
}

const CHARGING_ACCESS: NetworkItem[] = [
  {
    id: "dedicated",
    category: "Charging Access",
    title: "Dedicated Charging Stations",
    description: "Purpose-built EV charging points situated in accessible urban hubs and transit stops.",
    image: cardChargingStation,
    alt: "Minimalist dedicated EV charging pillar",
    icon: Zap,
  },
  {
    id: "standard-plug",
    category: "Charging Access",
    title: "Accessible Electrical Plug Options",
    description: "Standard 15A outlets listed by verified local hosts where supported for compatible EVs.",
    image: cardStandardPlug,
    alt: "Clean weatherproof standard electrical plug outlet for EV charging",
    icon: PlugZap,
  },
  {
    id: "local-shops",
    category: "Charging Access",
    title: "Local Shops & Businesses",
    description: "Neighborhood cafes, stores, and commercial spaces opening charging access to riders.",
    image: cardLocalBusiness,
    alt: "Modern neighborhood cafe with an electric scooter charging outside",
    icon: Store,
  },
];

const AMENITIES: NetworkItem[] = [
  {
    id: "restroom-seating",
    category: "Additional Services",
    title: "Restrooms & Comfortable Seating",
    description: "Clean, welcoming waiting spaces so riders can rest comfortably while their vehicle powers up.",
    image: cardWaitingLounge,
    alt: "Clean minimalist waiting lounge with comfortable bench seating",
    icon: Coffee,
  },
  {
    id: "phone-charging",
    category: "Additional Services",
    title: "Phone Charging & Rider Amenities",
    description: "Everyday essentials like mobile charging docks offered as clearly separated optional services.",
    image: cardPhoneCharge,
    alt: "Smartphone charging neatly on a minimalist counter dock",
    icon: Smartphone,
  },
];

export default function NetworkPartnersSection() {
  const [activeTab, setActiveTab] = useState<"charging" | "services">("charging");
  const items = activeTab === "charging" ? CHARGING_ACCESS : AMENITIES;

  return (
    <section className="lg:min-h-[100svh] flex items-center py-12 sm:py-14 lg:py-10 bg-[#FAFAFC]">
      <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-2.5">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF]">
                Charging Network &amp; Local Partners
              </span>
              <span className="w-10 h-px bg-[#0878FF]/45" aria-hidden="true" />
            </div>
            <h2 className="font-display font-bold text-[28px] sm:text-[36px] lg:text-[42px] text-[#111318] leading-[1.08] tracking-[-0.03em]">
              More ways to charge.{" "}
              <span className="text-[#697386]">Better places to pause.</span>
            </h2>
          </div>

          {/* Crisp segmented switch clearly distinguishing Charging Access vs Additional Services */}
          <div
            className="inline-flex items-center p-1 rounded-full bg-[#EEF0F4] border border-[#DCE2EB] self-start lg:self-auto"
            role="tablist"
            aria-label="Filter charging options and additional services"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "charging"}
              onClick={() => setActiveTab("charging")}
              className={`px-4 sm:px-5 py-2 rounded-full text-[13px] font-semibold transition-all whitespace-nowrap ${
                activeTab === "charging"
                  ? "bg-[#0878FF] text-white shadow-sm"
                  : "text-[#4C5566] hover:text-[#111318]"
              }`}
            >
              Charging Access (3)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "services"}
              onClick={() => setActiveTab("services")}
              className={`px-4 sm:px-5 py-2 rounded-full text-[13px] font-semibold transition-all whitespace-nowrap ${
                activeTab === "services"
                  ? "bg-[#111318] text-white shadow-sm"
                  : "text-[#4C5566] hover:text-[#111318]"
              }`}
            >
              Additional Services (2)
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`grid gap-5 sm:gap-6 ${
              activeTab === "charging" ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"
            }`}
          >
            {items.map((item) => {
              const Icon = item.icon;
              const isCharging = item.category === "Charging Access";
              return (
                <article
                  key={item.id}
                  className="group flex flex-col rounded-[22px] overflow-hidden bg-white border border-[#E2E6ED] shadow-[0_14px_34px_-18px_rgba(17,19,24,0.14)] hover:shadow-[0_20px_46px_-18px_rgba(17,19,24,0.2)] hover:border-[#C5D8F5] transition-all duration-300"
                >
                  <div className={`relative overflow-hidden bg-[#EEF0F4] ${activeTab === "charging" ? "aspect-[4/3] max-h-[260px] xl:max-h-[300px]" : "aspect-[16/10] max-h-[300px] xl:max-h-[340px]"}`}>
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold shadow-sm ${
                        isCharging
                          ? "bg-[#0878FF] text-white"
                          : "bg-[#FAFAFC]/[0.96] text-[#111318]"
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                      {item.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display font-bold text-[18px] text-[#111318] tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-[#555F70] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
