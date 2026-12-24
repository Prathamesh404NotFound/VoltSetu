import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import cardIndiaRoad from "@/assets/landing/card-india-road.webp";
import cardChargingStation from "@/assets/landing/card-charging-station.webp";
import cardLocalBusiness from "@/assets/landing/card-local-business.webp";
import cardWaitingLounge from "@/assets/landing/card-waiting-lounge.webp";
import cardPhoneCharge from "@/assets/landing/card-phone-charge.webp";
import cardStandardPlug from "@/assets/landing/card-standard-plug.webp";

export interface BackgroundCardItem {
  id: string;
  alt: string;
  type: "image" | "route";
  image?: string;
}

/**
 * Simple configuration array for the infinite right-to-left hero backdrop.
 * Add, remove, or reorder cards here without touching the hero or motorcycle.
 */
const BACKGROUND_CARDS: BackgroundCardItem[] = [
  {
    id: "ev-road",
    alt: "Electric motorcycle charging along an urban road",
    type: "image",
    image: cardIndiaRoad,
  },
  {
    id: "route-preview",
    alt: "Minimal route navigation preview",
    type: "route",
  },
  {
    id: "charging-location",
    alt: "Modern minimalist EV charging station",
    type: "image",
    image: cardChargingStation,
  },
  {
    id: "local-partner",
    alt: "Local partner business offering EV charging access",
    type: "image",
    image: cardLocalBusiness,
  },
  {
    id: "waiting-space",
    alt: "Comfortable modern waiting area",
    type: "image",
    image: cardWaitingLounge,
  },
  {
    id: "phone-charging",
    alt: "Phone charging dock amenity",
    type: "image",
    image: cardPhoneCharge,
  },
  {
    id: "standard-plug",
    alt: "Accessible standard electrical plug outlet",
    type: "image",
    image: cardStandardPlug,
  },
];

function RoutePreviewSurface() {
  return (
    <div className="relative w-full h-full bg-[#F3F6FA] overflow-hidden select-none">
      <svg
        viewBox="0 0 240 280"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="cp-bg-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#DDE4EE" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="240" height="280" fill="url(#cp-bg-grid)" />
        <path d="M -10 82 Q 90 120 250 70" fill="none" stroke="#E5ECF5" strokeWidth="9" />
        <path d="M 46 -10 Q 108 140 74 290" fill="none" stroke="#E5ECF5" strokeWidth="7" />
        <path d="M 164 -10 Q 144 148 214 290" fill="none" stroke="#E5ECF5" strokeWidth="7" />
        <path
          d="M 54 202 C 66 146, 130 166, 140 112 C 148 74, 174 80, 188 54"
          fill="none"
          stroke="#0878FF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <circle cx="54" cy="202" r="7" fill="#0878FF" fillOpacity="0.16" />
        <circle cx="54" cy="202" r="4" fill="#0878FF" fillOpacity="0.8" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="140" cy="112" r="8" fill="#42CFFF" fillOpacity="0.2" />
        <circle cx="140" cy="112" r="4.5" fill="#0878FF" fillOpacity="0.8" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="188" cy="54" r="6" fill="#111318" fillOpacity="0.12" />
        <circle cx="188" cy="54" r="3.5" fill="#111318" fillOpacity="0.55" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

interface BackgroundImageTrackProps {
  /** Animation duration for one full seamless loop (e.g. "36s"). */
  speed?: string;
}

export default function BackgroundImageTrack({ speed = "38s" }: BackgroundImageTrackProps) {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [overrideMotion, setOverrideMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Duplicate sequence exactly twice for seamless -50% translateX loop
  const loopedCards = [...BACKGROUND_CARDS, ...BACKGROUND_CARDS];

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{ ["--track-speed" as string]: speed }}
      aria-label="Charging ecosystem visuals moving in the background"
    >
      {/* Subtle soft edge masks blending cards seamlessly into the clean light studio backdrop */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 lg:w-32 z-10 bg-gradient-to-r from-[#F2F4F7] via-[#F2F4F7]/75 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 lg:w-32 z-10 bg-gradient-to-l from-[#F2F4F7] via-[#F2F4F7]/75 to-transparent"
        aria-hidden="true"
      />

      {/* Quiet, uniform, soft-contrast moving card track */}
      <div
        className={`cp-bg-track flex items-center py-4 sm:py-5 ${
          overrideMotion ? "cp-motion-override" : ""
        }`}
      >
        {loopedCards.map((card, index) => {
          const isClone = index >= BACKGROUND_CARDS.length;
          return (
            <div
              key={`${card.id}-${index}`}
              aria-hidden={isClone ? "true" : undefined}
              className="shrink-0 w-[132px] h-[168px] sm:w-[160px] sm:h-[204px] lg:w-[180px] lg:h-[228px] xl:w-[202px] xl:h-[256px] mx-2.5 sm:mx-3 lg:mx-3.5 rounded-[18px] overflow-hidden bg-white shadow-[0_14px_34px_-18px_rgba(17,19,24,0.16)]"
            >
              {card.type === "image" && card.image ? (
                <img
                  src={card.image}
                  alt={isClone ? "" : card.alt}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover saturate-[0.68] contrast-[0.90] brightness-[1.06] opacity-[0.68]"
                />
              ) : (
                <div className="w-full h-full opacity-[0.78]">
                  <RoutePreviewSurface />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Gentle accessible opt-in only when OS prefers-reduced-motion is active */}
      {prefersReduced && !overrideMotion && (
        <div className="relative z-20 flex justify-end max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pb-1">
          <button
            type="button"
            onClick={() => setOverrideMotion(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-[#DDE3EC] text-[11px] font-medium text-[#4A5363] hover:text-[#0878FF] hover:border-[#0878FF]/40 transition-colors"
          >
            <Play className="w-3 h-3 fill-current" />
            Play background motion
          </button>
        </div>
      )}
    </div>
  );
}
