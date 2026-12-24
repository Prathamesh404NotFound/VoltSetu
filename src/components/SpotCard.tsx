import { useState, useEffect, useMemo, type ReactNode } from "react";
import { Star, MapPin, Clock, BadgeCheck, Zap, Heart, Pause, Navigation, ArrowRight, Wifi } from "lucide-react";
import cardChargingStation from "@/assets/landing/card-charging-station.webp";
import cardLocalBusiness from "@/assets/landing/card-local-business.webp";
import partnerEditorial from "@/assets/landing/partner-editorial.webp";
import aboutEditorial from "@/assets/landing/about-editorial.webp";
import cardStandardPlug from "@/assets/landing/card-standard-plug.webp";
import FacilitiesChips from "@/components/FacilitiesChips";
import { cn } from "@/lib/utils";
import { isFavorite, toggleFavorite } from "@/lib/favoritesService";
import { aggregateRating, getSpotReviews } from "@/lib/reviewsService";
import type { Review } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "./Auth/AuthProvider";
import { Button } from "@/components/ui/button";
import GoogleLoginModal from "./Auth/GoogleLoginModal";
import {
  subscribeToSpotAvailability,
  SpotAvailability,
} from "@/lib/availabilityService";
import {
  subscribeLiveStatus,
  type LiveStatus,
} from "@/lib/liveStatusService";
import { subscribeWaitingCount } from "@/lib/waitlistService";
import { pricePerKmRs, sessionCostRs } from "@/lib/rideCostService";
import { useT } from "@/lib/i18n";
import { Users } from "lucide-react";

interface SpotCardProps {
  id?: string;
  name: string;
  host: string;
  /** Optional host id — enables the host name to link to the public host profile. */
  hostId?: string;
  hostPhone?: string;
  distance?: string;
  pricePerHour: number;
  rating: number | null;
  reviews: number;
  isOpen?: boolean;
  isVerified: boolean;
  isFeatured?: boolean;
  image?: string;
  outletType?: string;
  availableHours?: string;
  amenities?: Array<{ id?: string; icon?: string; name?: string }>;
  suggestedStop?: boolean;
  /** Rider-side pause flag from hostSettings (Round 34). */
  isPaused?: boolean;
  /** Explicit source tag: ChargePush Host vs Network Station */
  isNetworkStation?: boolean;
  onBook?: () => void;
  /** Live toggle overlay: host's "outlet available now" status. */
  showLiveStatus?: boolean;
  /** ₹/km cost line shown under the price. */
  showCostPerKm?: boolean;
  /** Optional direct Google Maps navigation URL. */
  googleMapsUrl?: string;
  googleMapsLink?: string;
}

const MAX_VISIBLE_BADGES = 2;

const FALLBACK_PARTNER_IMAGES = [partnerEditorial, cardLocalBusiness, cardStandardPlug, aboutEditorial];
const FALLBACK_NETWORK_IMAGES = [cardChargingStation, aboutEditorial, cardLocalBusiness, partnerEditorial];

function pickFallbackImage(seed: string, isNetworkStation?: boolean): string {
  const pool = isNetworkStation ? FALLBACK_NETWORK_IMAGES : FALLBACK_PARTNER_IMAGES;
  let hash = 5381;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) + hash + seed.charCodeAt(i)) >>> 0;
  }
  // Extra avalanche mixing so similar Firebase push IDs / names spread evenly
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x45d9f3b) >>> 0;
  hash = (hash ^ (hash >>> 16)) >>> 0;
  return pool[hash % pool.length];
}

function BadgeCluster({ badges }: { badges: Array<{ key: string; node: ReactNode }> }) {
  if (badges.length === 0) return null;

  const visible = badges.slice(0, MAX_VISIBLE_BADGES);
  const overflow = badges.length - MAX_VISIBLE_BADGES;

  return (
    <div className="flex flex-wrap items-start gap-1.5 max-w-[190px]">
      {visible.map((badge) => (
        <div key={badge.key}>{badge.node}</div>
      ))}
      {overflow > 0 && (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#111318]/75 backdrop-blur-md text-white text-[11px] font-semibold shadow-sm">
          +{overflow}
        </span>
      )}
    </div>
  );
}

const overlayBadgeClass =
  "inline-flex items-center gap-1 px-2.5 py-1 rounded-full backdrop-blur-md text-white text-[11px] font-semibold shadow-sm";

export default function SpotCard({
  id, name, host, hostId, hostPhone, distance, pricePerHour, rating, reviews,
  isOpen, isVerified, isFeatured, image, outletType, availableHours, amenities, suggestedStop, onBook,
  isPaused, isNetworkStation,
  showLiveStatus = true,
  showCostPerKm = true,
  googleMapsUrl, googleMapsLink,
}: SpotCardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [saved, setSaved] = useState<boolean>(() =>
    user ? isFavorite(user.id, id ?? "") : false
  );
  const [imgError, setImgError] = useState(false);
  const [spotReviews, setSpotReviews] = useState<Review[]>([]);
  const t = useT();
  const [liveStatus, setLiveStatus] = useState<LiveStatus | null>(null);
  const [waitlistCount, setWaitlistCount] = useState(0);

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    getSpotReviews(id).then((list) => mounted && setSpotReviews(list)).catch(() => mounted && setSpotReviews([]));
    return () => {
      mounted = false;
    };
  }, [id]);

  const displayRating = useMemo(() => {
    const { rating: avg, count } = aggregateRating(spotReviews, rating ?? 0);
    return { avg, count };
  }, [spotReviews, rating]);
  // null = no record yet (omit badge), non-null = live data
  const [availability, setAvailability] = useState<SpotAvailability | null | undefined>(undefined);

  useEffect(() => {
    if (!id) return;
    const unsub = subscribeToSpotAvailability(id, (av) => {
      setAvailability(av);
    });
    return unsub;
  }, [id]);

  useEffect(() => {
    if (!id || !showLiveStatus) return;
    const unsubStatus = subscribeLiveStatus(id, (st) => setLiveStatus(st));
    const unsubWait = subscribeWaitingCount(id, (count) => setWaitlistCount(count));
    return () => {
      unsubStatus();
      unsubWait();
    };
  }, [id, showLiveStatus]);

  useEffect(() => {
    setImgError(false);
  }, [image]);

  const hostFirstName = (host ?? "").trim().split(/\s+/)[0] || host || "Host";
  const isNew = !rating || reviews === 0;
  const showImage = Boolean(image) && !imgError;

  const statusBadges = useMemo(() => {
    const badges: Array<{ key: string; node: ReactNode }> = [];

    if (isFeatured) {
      badges.push({
        key: "featured",
        node: (
          <span className={cn(overlayBadgeClass, "bg-primary text-primary-foreground")}>
            Recommended
          </span>
        ),
      });
    }

    if (suggestedStop) {
      badges.push({
        key: "suggested",
        node: (
          <span className={cn(overlayBadgeClass, "bg-ev-green text-white")}>
            Suggested stop
          </span>
        ),
      });
    }

    if (isVerified) {
      badges.push({
        key: "verified",
        node: (
          <span className={cn(overlayBadgeClass, "bg-[#16A34A]/[0.92]")}>
            <BadgeCheck className="w-3 h-3" /> Verified
          </span>
        ),
      });
    }

    if (availability !== undefined && availability !== null) {
      badges.push({
        key: "occupancy",
        node: (
          <span
            className={cn(
              overlayBadgeClass,
              availability.isOccupied ? "bg-amber-600/90" : "bg-ev-green/90"
            )}
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full bg-white/90",
                availability.isOccupied && "animate-pulse"
              )}
            />
            {availability.isOccupied ? "Occupied" : "Available"}
          </span>
        ),
      });
    }

    if (isPaused) {
      badges.push({
        key: "paused",
        node: (
          <span className={cn(overlayBadgeClass, "bg-amber-500/90 text-white")}>
            <Pause className="w-3 h-3" /> On break
          </span>
        ),
      });
    } else if (isOpen !== undefined) {
      badges.push({
        key: "hours",
        node: (
          <span
            className={cn(
              overlayBadgeClass,
              isOpen ? "bg-[#16A34A]/[0.92]" : "bg-[#EF4444]/[0.92]"
            )}
          >
            {isOpen ? "Open" : "Closed"}
          </span>
        ),
      });
    }

    if (isNew) {
      badges.push({
        key: "new",
        node: (
          <span className={cn(overlayBadgeClass, "bg-[#0878FF]/[0.92]")}>
            New
          </span>
        ),
      });
    }

    if (outletType) {
      badges.push({
        key: "outlet",
        node: (
          <span className={cn(overlayBadgeClass, "bg-black/60")}>
            <Zap className="w-3 h-3 text-yellow-400" /> {outletType}
          </span>
        ),
      });
    }

    // Live host toggle: "Outlet available now" beats the schedule-derived badge.
    if (liveStatus !== null) {
      badges.push({
        key: "live",
        node: (
          <span className={cn(overlayBadgeClass, liveStatus.available ? "bg-ev-green/90" : "bg-rose-600/90")}>
            <span className={cn("w-1.5 h-1.5 rounded-full bg-white/90", liveStatus.available ? "animate-pulse" : "")} />
            {liveStatus.available ? t("spot.available") : t("spot.occupied")}
          </span>
        ),
      });
    }

    if (liveStatus !== null && !liveStatus.available && waitlistCount > 0) {
      badges.push({
        key: "waitlist",
        node: (
          <span className={cn(overlayBadgeClass, "bg-amber-500/90")}>
            <Users className="w-3 h-3" /> {waitlistCount} {t("spot.waitlist").toLowerCase().includes("join") ? "waiting" : "on waitlist"}
          </span>
        ),
      });
    }

    return badges;
  }, [isFeatured, suggestedStop, isPaused, isVerified, availability, isOpen, isNew, outletType, liveStatus, waitlistCount, t]);

  const handleBookNow = () => {
    if (isPaused) {
      toast({ title: "Short break", description: "This host is on a short break — their listing will be back soon." });
      return;
    }
    if (!user) {
      setShowLoginModal(true);
    } else if (onBook) {
      onBook();
    }
  };

  // Popup press animation — a short scale-up pulse on tap/click so the card
  // feels responsive on both touch and mouse.
  const [popping, setPopping] = useState(false);
  const handleCardPress = () => {
    if (popping) return;
    setPopping(true);
    window.setTimeout(() => setPopping(false), 180);
  };

  const fallbackSrc = useMemo(
    () => pickFallbackImage(id || name || "chargepush", isNetworkStation),
    [id, name, isNetworkStation]
  );
  const displayImage = showImage ? image! : fallbackSrc;

  return (
    <div
      onClick={handleCardPress}
      onPointerDown={handleCardPress}
      className={cn(
        "group relative bg-white rounded-[24px] border border-[#E2E6ED] overflow-hidden shadow-[0_14px_38px_-20px_rgba(17,19,24,0.14)] hover:shadow-[0_24px_54px_-18px_rgba(8,120,255,0.22)] hover:border-[#0878FF]/65 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full",
        isPaused && "opacity-75 hover:translate-y-0",
        isFeatured && "ring-2 ring-[#0878FF]/65 border-[#0878FF]/55",
        popping && "scale-[1.015] -translate-y-1 duration-150 z-10"
      )}
      style={{ transformOrigin: "center center" }}
    >
      {/* Photo Stage with overlaid pills */}
      <div className="relative h-48 overflow-hidden flex-shrink-0 rounded-b-[18px] bg-[#EEF0F4]">
        <img
          src={displayImage}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
          onError={() => {
            if (showImage) setImgError(true);
          }}
        />

        {/* Subtle legibility scrims (top + bottom edges only) */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/55"
          aria-hidden="true"
        />

        {/* Top-left: status badges */}
        <div className="absolute top-3 left-3 z-10">
          <BadgeCluster badges={statusBadges} />
        </div>

        {/* Top-right: save / heart */}
        <div className="absolute top-3 right-3 z-10">
          <button
            type="button"
            aria-label="Save spot"
            aria-pressed={saved}
            onClick={(e) => {
              e.stopPropagation();
              if (!user) {
                setShowLoginModal(true);
                toast({ title: "Sign in to save spots", description: "Your saved spots travel with your account." });
                return;
              }
              const result = toggleFavorite(user.id, {
                id: id ?? "",
                name,
                host,
                pricePerHour,
              });
              setSaved(result === "saved");
              toast({ title: result === "saved" ? "Spot saved" : "Spot removed" });
            }}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-[#111318]/55 backdrop-blur-md text-white border border-white/15 shadow-sm hover:bg-[#111318]/75 transition-colors"
          >
            <Heart
              className={cn("w-4 h-4", saved && "fill-rose-400 text-rose-400")}
            />
          </button>
        </div>

        {/* Bottom-left & bottom-right overlaid source + status pills */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2">
          {isNetworkStation ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111318]/[0.88] backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-[0.06em] shadow-sm">
              <Zap className="w-3 h-3 text-[#42CFFF] fill-[#42CFFF]" /> Network Station
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.95] backdrop-blur-md text-[#111318] text-[10px] font-bold uppercase tracking-[0.06em] shadow-sm">
              <Zap className="w-3 h-3 text-[#0878FF] fill-[#0878FF]" /> ChargePush Partner
            </span>
          )}

          {isOpen === false ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EF4444]/[0.90] backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-[0.06em] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white/90" /> Unavailable
            </span>
          ) : isPaused ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#475569]/[0.90] backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-[0.06em] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white/80" /> Paused
            </span>
          ) : availability?.isOccupied || liveStatus?.available === false ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#D97706]/[0.92] backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-[0.06em] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Occupied
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#16A34A]/[0.88] backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-[0.06em] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A7F3D0]" /> Ready
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {amenities && amenities.length > 0 && (
          <div className="mb-2.5">
            <FacilitiesChips amenities={amenities.slice(0, 4)} />
          </div>
        )}

        <h3 className="font-display font-bold text-[17.5px] sm:text-[18.5px] text-[#111318] group-hover:text-[#0878FF] transition-colors leading-snug tracking-[-0.015em] mb-3 line-clamp-2">
          {name}
        </h3>

        {/* Host trust + pricing panel */}
        <div className="mb-3 bg-[#F4F6FA] px-3.5 py-3 rounded-[16px] border border-[#E6EAF1]">
          <div className="flex items-center gap-1.5 text-[12px] text-[#555F70] mb-1">
            {hostId ? (
              <a
                href={`/host/${encodeURIComponent(hostId)}`}
                onClick={(e) => e.stopPropagation()}
                className="font-semibold text-[#111318]/80 hover:text-[#0878FF] transition-colors underline-offset-2 hover:underline"
              >
                {hostFirstName}
              </a>
            ) : (
              <span className="font-semibold text-[#111318]/80">{hostFirstName}</span>
            )}
            {isVerified && (
              <BadgeCheck className="w-3.5 h-3.5 text-[#0878FF] shrink-0" aria-label="Verified host" />
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            {isNetworkStation && (!pricePerHour || pricePerHour === 0) ? (
              <>
                <span className="font-display text-[18px] font-bold text-[#0878FF] tracking-tight">
                  Pay at Station
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-[0.06em] text-[#0878FF] bg-[#EBF4FF] px-2.5 py-1 rounded-full border border-[#CFE3FF] shrink-0">
                  Network Rates
                </span>
              </>
            ) : !pricePerHour || pricePerHour === 0 ? (
              <>
                <span className="font-display text-[18px] font-bold text-[#16A34A] tracking-tight">
                  Free Charging
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-[0.06em] text-[#15803D] bg-[#ECFDF5] px-2.5 py-1 rounded-full border border-[#BBF7D0] shrink-0">
                  No Charge
                </span>
              </>
            ) : (
              <>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-[26px] font-bold text-[#111318] tracking-[-0.02em] leading-none">
                    ₹{pricePerHour}
                  </span>
                  <span className="text-[12.5px] font-semibold text-[#646E80]">/hr</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-[0.06em] text-[#111318] bg-white px-2.5 py-1 rounded-full border border-[#DCE2EB] shadow-[0_2px_6px_-2px_rgba(17,19,24,0.08)] shrink-0">
                  <Wifi className="w-3 h-3 text-[#0878FF]" />
                  {isNetworkStation ? "Network Rates" : "Pay at Spot"}
                </span>
              </>
            )}
          </div>

          {showCostPerKm && (() => {
            const perKm = pricePerKmRs(pricePerHour);
            const session = sessionCostRs(pricePerHour);
            if (perKm === null) return null;
            return (
              <p className="text-[11px] font-semibold text-[#15803D] mt-1.5">
                ₹{perKm.toFixed(2)}{t("spot.perKm")} · ₹{session.toFixed(2)}/10 {t("spot.minutes")}
              </p>
            );
          })()}
        </div>

        {/* Meta strip: distance, rating, hours */}
        <div className="grid grid-cols-2 gap-y-2 gap-x-2 text-[12px] font-medium text-[#4C5566] mb-4 mt-auto bg-[#F4F6FA]/70 px-3.5 py-2.5 rounded-[14px] border border-[#E6EAF1]">
          {distance && (
            <span className="flex items-center gap-1.5" title="Distance">
              <MapPin className="w-3.5 h-3.5 text-[#0878FF] shrink-0" />
              <span className="truncate font-semibold text-[#111318]">{distance}</span>
            </span>
          )}

          {displayRating.count > 0 ? (
            <span className="flex items-center gap-1.5" title="Rating">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
              <span className="text-[#111318] font-semibold">
                {displayRating.avg.toFixed(1)} <span className="text-[#646E80] font-normal">({displayRating.count})</span>
              </span>
            </span>
          ) : rating && rating > 0 ? (
            <span className="flex items-center gap-1.5" title="Rating">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
              <span className="text-[#111318] font-semibold">
                {rating.toFixed(1)} <span className="text-[#646E80] font-normal">({reviews}+)</span>
              </span>
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-[#646E80]" title="Rating">
              <Star className="w-3.5 h-3.5 text-[#A0AAB8] shrink-0" />
              <span className="truncate">No reviews yet</span>
            </span>
          )}

          <span className="flex items-center gap-1.5 col-span-2" title="Availability">
            <Clock className="w-3.5 h-3.5 text-[#0878FF] shrink-0" />
            <span className="truncate text-[#4C5566]">
              {availableHours || "24/7"}
            </span>
            {isOpen !== undefined && (
              <span
                className={cn(
                  "ml-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
                  isOpen ? "bg-[#16A34A]/10 text-[#15803D]" : "bg-[#EF4444]/10 text-[#DC2626]"
                )}
              >
                <span className={cn("w-1.5 h-1.5 rounded-full", isOpen ? "bg-[#16A34A]" : "bg-[#DC2626]")} />
                {isOpen ? "Open" : "Closed"}
              </span>
            )}
          </span>
        </div>

        {/* Action row (clean — no Call / WhatsApp buttons) */}
        <div className="flex gap-2.5 mt-auto">
          {isNetworkStation && (googleMapsUrl || googleMapsLink) ? (
            <>
              <Button
                onClick={handleBookNow}
                disabled={isOpen === false}
                aria-disabled={isOpen === false}
                className={cn(
                  "flex-1 h-11 rounded-full font-semibold text-[13.5px] bg-[#0878FF] hover:bg-[#0666DC] text-white border-0 shadow-[0_12px_24px_-10px_rgba(8,120,255,0.55)] transition-all gap-1.5",
                  isOpen === false && "bg-[#92C2FD] hover:bg-[#92C2FD] disabled:opacity-100 shadow-none cursor-not-allowed"
                )}
              >
                <span>{isOpen === false ? "Currently Closed" : "Book / Request"}</span>
                {isOpen !== false && <ArrowRight className="w-3.5 h-3.5" />}
              </Button>
              <a
                href={googleMapsUrl || googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 rounded-full font-semibold text-[13px] px-4 bg-[#111318] hover:bg-[#0878FF] text-white transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" /> Navigate
              </a>
            </>
          ) : isNetworkStation ? (
            <>
              <Button
                onClick={handleBookNow}
                disabled={isOpen === false}
                aria-disabled={isOpen === false}
                className={cn(
                  "flex-1 h-11 rounded-full font-semibold text-[13.5px] bg-[#0878FF] hover:bg-[#0666DC] text-white border-0 shadow-[0_12px_24px_-10px_rgba(8,120,255,0.55)] transition-all gap-1.5",
                  isOpen === false && "bg-[#92C2FD] hover:bg-[#92C2FD] disabled:opacity-100 shadow-none cursor-not-allowed"
                )}
              >
                <span>{isOpen === false ? "Currently Closed" : "Book / Request"}</span>
                {isOpen !== false && <ArrowRight className="w-3.5 h-3.5" />}
              </Button>
              <Button
                onClick={handleBookNow}
                disabled={isOpen === false}
                className="flex-1 h-11 rounded-full font-semibold text-[13px] bg-[#111318] hover:bg-[#0878FF] text-white border-0 transition-colors"
              >
                Station Details
              </Button>
            </>
          ) : (
            <Button
              onClick={handleBookNow}
              disabled={isOpen === false}
              aria-disabled={isOpen === false}
              className={cn(
                "w-full h-11 rounded-full font-semibold text-[14px] bg-[#0878FF] hover:bg-[#0666DC] text-white border-0 shadow-[0_12px_24px_-10px_rgba(8,120,255,0.58)] transition-all gap-1.5",
                isOpen === false && "bg-[#92C2FD] hover:bg-[#92C2FD] disabled:opacity-100 shadow-none cursor-not-allowed"
              )}
            >
              <span>{isOpen === false ? "Currently Closed" : isPaused ? "Temporarily Paused" : "Book / Request"}</span>
              {isOpen !== false && !isPaused && <ArrowRight className="w-4 h-4" />}
            </Button>
          )}
        </div>
      </div>

      {showLoginModal && (
        <GoogleLoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
      )}
    </div>
  );
}
