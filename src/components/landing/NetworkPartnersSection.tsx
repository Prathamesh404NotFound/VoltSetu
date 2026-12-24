import { motion } from "framer-motion";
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
  featured?: boolean;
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
    featured: true,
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
    description: "Clean, welcoming waiting spaces so riders can rest while their vehicle powers up.",
    image: cardWaitingLounge,
    alt: "Clean minimalist waiting lounge with comfortable bench seating",
    icon: Coffee,
  },
  {
    id: "phone-charging",
    category: "Additional Services",
    title: "Phone Charging & Rider Amenities",
    description: "Everyday essentials like mobile charging docks offered as separate optional services.",
    image: cardPhoneCharge,
    alt: "Smartphone charging neatly on a minimalist counter dock",
    icon: Smartphone,
  },
];

function NetworkCard({ item, index }: { item: NetworkItem; index: number }) {
  const Icon = item.icon;
  const isCharging = item.category === "Charging Access";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col rounded-[24px] overflow-hidden bg-white border border-[#E2E6ED] shadow-[0_14px_38px_-18px_rgba(17,19,24,0.14)] hover:shadow-[0_24px_54px_-20px_rgba(17,19,24,0.2)] hover:border-[#C5D8F5] transition-all duration-300"
    >
      <div className="relative overflow-hidden aspect-[4/3] bg-[#EEF0F4]">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span
          className={`absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md border ${
            isCharging
              ? "bg-[#0878FF] text-white border-[#0878FF]/40 shadow-sm"
              : "bg-[#FAFAFC]/[0.95] text-[#111318] border-white/80 shadow-sm"
          }`}
        >
          <Icon className="w-3 h-3" />
          {item.category}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-[19px] sm:text-[20px] text-[#111318] tracking-tight leading-snug">
          {item.title}
        </h3>
        <p className="text-[14px] text-[#555F70] mt-2 leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function NetworkPartnersSection() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-[#FAFAFC]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#0878FF]">
                Charging Network &amp; Local Partners
              </span>
              <span className="w-10 h-px bg-[#0878FF]/45" aria-hidden="true" />
            </div>
            <h2 className="font-display font-bold text-[32px] sm:text-[42px] lg:text-[48px] text-[#111318] leading-[1.08] tracking-[-0.03em]">
              More ways to charge.{" "}
              <span className="text-[#697386]">Better places to pause.</span>
            </h2>
          </div>

          <p className="text-[14.5px] sm:text-[15.5px] text-[#555F70] max-w-md leading-relaxed">
            We clearly separate primary <span className="font-semibold text-[#111318]">charging availability</span> from optional <span className="font-semibold text-[#111318]">additional services</span> so riders always know what a location offers.
          </p>
        </div>

        {/* Group 1: Charging Access */}
        <div className="mb-12">
          <div className="flex items-center gap-2.5 mb-5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0878FF]" aria-hidden="true" />
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#111318]">
              Charging Access
            </h3>
            <span className="h-px flex-1 bg-[#E5E9F0]" aria-hidden="true" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHARGING_ACCESS.map((item, idx) => (
              <NetworkCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>

        {/* Group 2: Additional Services */}
        <div>
          <div className="flex items-center gap-2.5 mb-5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#111318]" aria-hidden="true" />
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#111318]">
              Additional Services &amp; Amenities
            </h3>
            <span className="h-px flex-1 bg-[#E5E9F0]" aria-hidden="true" />
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {AMENITIES.map((item, idx) => (
              <NetworkCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
