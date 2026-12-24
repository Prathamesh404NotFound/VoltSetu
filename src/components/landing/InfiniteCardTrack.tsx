import { useState, useEffect } from "react";
import { MapPin, Navigation, Zap, Coffee, Smartphone, PlugZap, Store, ArrowUpRight, Play } from "lucide-react";
import cardIndiaRoad from "@/assets/landing/card-india-road.webp";
import cardChargingStation from "@/assets/landing/card-charging-station.webp";
import cardLocalBusiness from "@/assets/landing/card-local-business.webp";
import cardWaitingLounge from "@/assets/landing/card-waiting-lounge.webp";
import cardPhoneCharge from "@/assets/landing/card-phone-charge.webp";
import cardStandardPlug from "@/assets/landing/card-standard-plug.webp";
import chargePushMark from "@/assets/chargepush-brand-mark.png";

interface TrackCard {
  id: string;
  label: string;
  subtitle: string;
  type: "photo" | "route" | "brand";
  image?: string;
  alt?: string;
  offsetClass: string;
  tiltClass: string;
  icon: typeof Zap;
}

const MAIN_CARDS: TrackCard[] = [
  {
    id: "india-road",
    label: "EV on Indian Roads",
    subtitle: "Keep daily rides moving",
    type: "photo",
    image: cardIndiaRoad,
    alt: "Electric motorcycle charging along an Indian urban boulevard",
    offsetClass: "translate-y-1.5",
    tiltClass: "[transform:rotateY(4deg)]",
    icon: MapPin,
  },
  {
    id: "route-preview",
    label: "Smart Route Planning",
    subtitle: "Illustrative journey view",
    type: "route",
    offsetClass: "-translate-y-2",
    tiltClass: "[transform:rotateY(2deg)]",
    icon: Navigation,
  },
  {
    id: "charging-hub",
    label: "Charging Locations",
    subtitle: "Dedicated EV stations",
    type: "photo",
    image: cardChargingStation,
    alt: "Modern minimalist EV charging pillar in a courtyard plaza",
    offsetClass: "translate-y-1",
    tiltClass: "[transform:rotateY(-2deg)]",
    icon: Zap,
  },
  {
    id: "local-business",
    label: "Local Business Hosts",
    subtitle: "Shops & cafes offering power",
    type: "photo",
    image: cardLocalBusiness,
    alt: "Modern local cafe exterior with an electric scooter charging outside",
    offsetClass: "-translate-y-1.5",
    tiltClass: "[transform:rotateY(-3deg)]",
    icon: Store,
  },
  {
    id: "brand-statement",
    label: "ChargePush",
    subtitle: "Go Further. Worry Less.",
    type: "brand",
    offsetClass: "translate-y-2",
    tiltClass: "[transform:rotateY(-4deg)]",
    icon: ArrowUpRight,
  },
  {
    id: "waiting-lounge",
    label: "Comfortable Waiting Area",
    subtitle: "Clean seating & restroom access",
    type: "photo",
    image: cardWaitingLounge,
    alt: "Minimalist clean waiting lounge with oak and charcoal seating",
    offsetClass: "-translate-y-1",
    tiltClass: "[transform:rotateY(3deg)]",
    icon: Coffee,
  },
  {
    id: "phone-charge",
    label: "Phone Charging",
    subtitle: "Useful rider amenities",
    type: "photo",
    image: cardPhoneCharge,
    alt: "Smartphone charging neatly at a clean minimalist station",
    offsetClass: "translate-y-1.5",
    tiltClass: "[transform:rotateY(1deg)]",
    icon: Smartphone,
  },
  {
    id: "standard-plug",
    label: "Accessible Plug Options",
    subtitle: "Where supported by hosts",
    type: "photo",
    image: cardStandardPlug,
    alt: "Clean weatherproof standard electrical plug charging an EV scooter",
    offsetClass: "-translate-y-1.5",
    tiltClass: "[transform:rotateY(-2deg)]",
    icon: PlugZap,
  },
];

// Distant subtle parallax sequence (smaller, softer, slower)
const DISTANT_CARDS = [
  { id: "d1", image: cardChargingStation },
  { id: "d2", image: cardWaitingLounge },
  { id: "d3", image: cardIndiaRoad },
  { id: "d4", image: cardLocalBusiness },
  { id: "d5", image: cardStandardPlug },
  { id: "d6", image: cardPhoneCharge },
];

function RoutePreviewCardContent() {
  return (
    <div className="relative w-full h-full bg-[#F5F8FC] flex flex-col justify-between p-3.5 sm:p-4 overflow-hidden select-none">
      <svg
        viewBox="0 0 240 300"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="cp-map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#DDE5F0" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="240" height="300" fill="url(#cp-map-grid)" />
        <path d="M -10 80 Q 90 120 250 70" fill="none" stroke="#E6ECF5" strokeWidth="10" />
        <path d="M 40 -10 Q 110 150 75 310" fill="none" stroke="#E6ECF5" strokeWidth="8" />
        <path d="M 165 -10 Q 145 160 220 310" fill="none" stroke="#E6ECF5" strokeWidth="8" />
        <path
          d="M 52 212 C 62 156, 130 175, 138 118 C 145 78, 174 86, 186 58"
          fill="none"
          stroke="#0878FF"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M 52 212 C 62 156, 130 175, 138 118 C 145 78, 174 86, 186 58"
          fill="none"
          stroke="#42CFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        <circle cx="52" cy="212" r="9" fill="#0878FF" fillOpacity="0.16" />
        <circle cx="52" cy="212" r="5" fill="#0878FF" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="138" cy="118" r="10" fill="#42CFFF" fillOpacity="0.22" />
        <circle cx="138" cy="118" r="5.5" fill="#0878FF" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="186" cy="58" r="9" fill="#111318" fillOpacity="0.12" />
        <circle cx="186" cy="58" r="5" fill="#111318" stroke="#FFFFFF" strokeWidth="2" />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span className="px-2 py-0.5 rounded-full bg-white border border-[#DCE4F0] text-[9.5px] font-semibold text-[#3A4150] shadow-xs">
          Route Preview
        </span>
        <span className="w-2 h-2 rounded-full bg-[#0878FF]" />
      </div>

      <div className="relative z-10 rounded-xl bg-white border border-[#E0E7F1] p-2.5 shadow-[0_8px_20px_-8px_rgba(17,19,24,0.16)]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-[#0878FF]/10 text-[#0878FF] flex items-center justify-center shrink-0">
            <Zap className="w-3 h-3" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-[#111318] leading-tight truncate">
              Stop Along Route
            </p>
            <p className="text-[9px] text-[#646E80] leading-tight mt-0.5 truncate">
              Illustrative preview
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrandStatementCardContent() {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#232936] via-[#1B202B] to-[#111318] p-4 sm:p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#0878FF]/25 blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 space-y-2 pt-1">
        <p className="font-display font-bold text-[16px] sm:text-[18px] lg:text-[20px] text-white leading-[1.12] tracking-tight">
          Go Further.
          <br />
          <span className="text-white/80">Worry Less.</span>
        </p>
        <div className="w-8 h-[2.5px] rounded-full bg-[#0878FF]" />
      </div>

      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/10">
        <div className="flex items-center gap-2">
          <img
            src={chargePushMark}
            alt=""
            width={20}
            height={20}
            className="w-5 h-5 rounded-md object-contain"
          />
          <span className="text-[10px] font-bold tracking-[0.06em] uppercase text-white/90">
            ChargePush
          </span>
        </div>
      </div>
    </div>
  );
}

function CardItem({ card, isClone = false }: { card: TrackCard; isClone?: boolean }) {
  const Icon = card.icon;

  return (
    <div
      aria-hidden={isClone ? "true" : undefined}
      className={`group relative shrink-0 w-[140px] h-[186px] sm:w-[168px] sm:h-[222px] lg:w-[186px] lg:h-[246px] xl:w-[218px] xl:h-[290px] [@media(min-width:1024px)_and_(max-height:740px)]:w-[162px] [@media(min-width:1024px)_and_(max-height:740px)]:h-[214px] mx-2 sm:mx-2.5 lg:mx-3.5 rounded-[18px] sm:rounded-[22px] overflow-hidden border border-white/90 bg-white shadow-[0_18px_42px_-16px_rgba(17,19,24,0.22),0_4px_10px_-4px_rgba(17,19,24,0.08)] transition-transform duration-500 ease-out hover:scale-[1.035] ${card.offsetClass} ${card.tiltClass}`}
    >
      {card.type === "photo" && card.image && (
        <>
          <img
            src={card.image}
            alt={isClone ? "" : card.alt ?? card.label}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111318]/65 via-[#111318]/5 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-1.5 text-white">
            <span className="w-5 h-5 rounded-md bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shrink-0">
              <Icon className="w-2.5 h-2.5 text-[#42CFFF]" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[10.5px] font-semibold leading-tight truncate">
                {card.label}
              </p>
              <p className="text-[8.5px] sm:text-[9px] text-white/75 leading-tight truncate max-h-0 opacity-0 group-hover:max-h-4 group-hover:opacity-100 transition-all duration-300">
                {card.subtitle}
              </p>
            </div>
          </div>
        </>
      )}

      {card.type === "route" && <RoutePreviewCardContent />}
      {card.type === "brand" && <BrandStatementCardContent />}
    </div>
  );
}

export default function InfiniteCardTrack() {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [overrideMotion, setOverrideMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  const overrideClass = overrideMotion ? "cp-motion-override" : "";

  return (
    <div
      className="relative w-full overflow-x-clip select-none pointer-events-auto"
      aria-label="ChargePush charging experiences carousel"
    >
      {/* Edge soft studio fades */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 lg:w-28 z-20 bg-gradient-to-r from-[#EAEFF5] via-[#EAEFF5]/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 lg:w-28 z-20 bg-gradient-to-l from-[#EAEFF5] via-[#EAEFF5]/70 to-transparent"
        aria-hidden="true"
      />

      {/* Layer 1: Distant slower parallax cards */}
      <div
        className="hidden md:block absolute -top-6 left-0 right-0 opacity-[0.26] blur-[0.8px] pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className={`cp-marquee-track-slow ${overrideClass}`}>
          {[...DISTANT_CARDS, ...DISTANT_CARDS].map((item, idx) => (
            <div
              key={`distant-${item.id}-${idx}`}
              className="shrink-0 w-[124px] h-[160px] lg:w-[144px] lg:h-[186px] mx-6 lg:mx-8 rounded-2xl overflow-hidden border border-white/60 shadow-sm"
            >
              <img
                src={item.image}
                alt=""
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover grayscale-[20%]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Layer 2: Primary continuous RIGHT -> LEFT infinite track */}
      <div
        className="relative z-10 py-3 sm:py-4 lg:py-5 overflow-hidden"
        style={{ perspective: "1400px" }}
      >
        <div className={`cp-marquee-track ${overrideClass}`}>
          {MAIN_CARDS.map((card) => (
            <CardItem key={`a-${card.id}`} card={card} />
          ))}
          {MAIN_CARDS.map((card) => (
            <CardItem key={`b-${card.id}`} card={card} isClone />
          ))}
        </div>
      </div>

      {/* Only shown if OS prefers-reduced-motion paused the animation */}
      {prefersReduced && !overrideMotion && (
        <div className="relative z-30 flex justify-end max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 mt-1">
          <button
            type="button"
            onClick={() => setOverrideMotion(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DCE2EB] text-[11px] font-semibold text-[#3A4150] hover:text-[#0878FF] hover:border-[#0878FF]/40 shadow-xs transition-colors"
          >
            <Play className="w-3 h-3 fill-current" />
            Play background motion
          </button>
        </div>
      )}
    </div>
  );
}
