/**
 * ChargePush Rescue — emergency stranded-rider mode.
 *
 * Dark-graphite SOS cockpit:
 * - Auto geolocation with real city-fallback re-ranking
 * - Persistent live countdown in the sticky header
 * - Battery-level range filter with clear empty-state fallback
 * - Interactive MapLibre GL rescue map showing rider position + nearest pins
 * - One-tap Share Live Location, Emergency Charge booking, Navigate, Call & WhatsApp
 */

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ChargePushMap } from "@/components/map/ChargePushMap";
import SEO from "@/components/SEO";
import {
  BatteryWarning,
  Battery,
  MapPin,
  Phone,
  MessageCircle,
  Zap,
  Loader2,
  ShieldCheck,
  Clock,
  X,
  Navigation,
  LifeBuoy,
  PhoneCall,
  Share2,
  Check,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "@/components/Auth/AuthProvider";
import { getAllChargingSpots } from "@/lib/hostRegistration";
import { getAllNetworkStations, mergeNetworkStations } from "@/lib/networkStationsService";
import {
  resolveRiderPosition,
  rankSpotsByDistance,
  spotCoordinate,
  RESCUE_WINDOW_MINUTES,
  type RescueSpot,
} from "@/lib/rescueService";
import { getBatchHostSettings, isHostPaused } from "@/lib/hostSettingsService";
import { getActiveCities, type CityInfo } from "@/lib/cities";
import { submitEmergencyBooking } from "@/lib/bookingService";
import type { ChargingSpot } from "@/types";

/** Approximate range (km) a two-wheeler can travel per 10% battery left. */
const KM_PER_10_PERCENT = 8;

const BATTERY_LEVELS = [5, 10, 20, 30, 40] as const;

const SAFETY_TIPS = [
  {
    title: "Push, don't drain",
    desc: "Push your EV instead of riding on near-zero charge to protect the battery pack.",
  },
  {
    title: "Stay dry & safe",
    desc: "Never plug in near standing water or rain; ask the host to inspect the outlet first.",
  },
  {
    title: "Stay visible",
    desc: "Keep your helmet on and park facing the street so help can spot you easily.",
  },
  {
    title: "Share your location",
    desc: "Send your live GPS pin to a trusted friend or family member while waiting.",
  },
];

function useCountdown(initialSeconds: number) {
  const [endTime] = useState(() => Date.now() + initialSeconds * 1000);
  const [left, setLeft] = useState(initialSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining <= 0) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [endTime]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

export default function EmergencyRescue() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const activeCities = useMemo(() => getActiveCities(), []);

  const [stage, setStage] = useState<"locating" | "ready">("locating");
  const [source, setSource] = useState<"gps" | "city">("gps");
  const [error, setError] = useState<string | null>(null);
  const [riderPos, setRiderPos] = useState<{ lat: number; lng: number } | null>(null);
  const [rawSpots, setRawSpots] = useState<ChargingSpot[]>([]);
  const [battery, setBattery] = useState<number | null>(null);
  const [city, setCity] = useState<CityInfo | null>(null);
  const [manualCity, setManualCity] = useState(false);
  const [bookingSpot, setBookingSpot] = useState<RescueSpot | null>(null);
  const [doneIds, setDoneIds] = useState<Set<string>>(new Set());
  const [sharing, setSharing] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const display = useCountdown(RESCUE_WINDOW_MINUTES * 60);

  useEffect(() => {
    if (loading) return;
    let cancelled = false;
    setStage("locating");
    (async () => {
      try {
        const pos = await resolveRiderPosition();
        if (cancelled) return;
        setSource(pos.source);
        setRiderPos({ lat: pos.lat, lng: pos.lng });
        setError(pos.error || null);

        if (pos.source === "city") {
          setManualCity(true);
          const found = activeCities.find(
            (c) => Math.abs(c.lat - pos.lat) < 0.05 && Math.abs(c.lng - pos.lng) < 0.05
          );
          setCity(found ?? activeCities[0] ?? null);
        } else {
          setManualCity(false);
        }

        const [all, net] = await Promise.all([getAllChargingSpots(), getAllNetworkStations()]);
        if (cancelled) return;
        const merged = mergeNetworkStations(all, net);
        const hostIds = Array.from(
          new Set(
            merged
              .filter((s: any) => !s.isNetworkStation && s.hostId)
              .map((s: any) => s.hostId as string)
          )
        );
        const settingsMap = await getBatchHostSettings(hostIds);
        if (cancelled) return;
        const unpaused = merged.filter((s: any) =>
          s.isNetworkStation ? true : !isHostPaused(settingsMap[s.hostId ?? ""] ?? null)
        ) as ChargingSpot[];

        setRawSpots(unpaused);
        setStage("ready");
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Rescue finder failed.");
        setStage("ready");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loading, retryKey, activeCities]);

  // Re-rank spots dynamically whenever rider position or selected city changes
  const activePos = city && source === "city" ? { lat: city.lat, lng: city.lng } : riderPos;

  const rankedSpots = useMemo(() => {
    if (!activePos || rawSpots.length === 0) return [];
    return rankSpotsByDistance(rawSpots, activePos.lat, activePos.lng);
  }, [rawSpots, activePos]);

  const rangeKm = battery ? (battery / 10) * KM_PER_10_PERCENT : null;

  const inRangeSpots = useMemo(() => {
    if (!rangeKm) return rankedSpots;
    return rankedSpots.filter((s) => Number.isFinite(s.distanceKm) && s.distanceKm <= rangeKm);
  }, [rankedSpots, rangeKm]);

  const outOfRangeFallback = Boolean(rangeKm && inRangeSpots.length === 0 && rankedSpots.length > 0);
  const nearest = useMemo(
    () => (outOfRangeFallback ? rankedSpots : inRangeSpots).slice(0, 4),
    [outOfRangeFallback, rankedSpots, inRangeSpots]
  );

  const handleSelectCity = (c: CityInfo) => {
    setCity(c);
    setSource("city");
    setRiderPos({ lat: c.lat, lng: c.lng });
  };

  const handleShareLocation = async () => {
    if (!activePos) {
      toast.error("Location not available yet.");
      return;
    }
    const mapsUrl = `https://www.google.com/maps?q=${activePos.lat.toFixed(6)},${activePos.lng.toFixed(6)}`;
    const text = `I need EV charging assistance on ChargePush. My location: ${mapsUrl}`;
    setSharing(true);
    try {
      if (navigator.share) {
        await navigator.share({ title: "ChargePush Rescue — My Location", text, url: mapsUrl });
      } else {
        await navigator.clipboard.writeText(text);
        toast.success("Location link copied — paste it to send!");
      }
    } catch {
      /* user cancelled share */
    } finally {
      setSharing(false);
    }
  };

  const handleRescue = async (rescue: RescueSpot) => {
    if (!user) {
      toast.error("Sign in first — we need to know who to rescue.");
      navigate("/?signin=rescue");
      return;
    }
    setBookingSpot(rescue);
    try {
      await submitEmergencyBooking(rescue.spot as ChargingSpot);
      setDoneIds((prev) => new Set(prev).add(rescue.spot.id));
      toast.success(`Rescue request sent to ${rescue.spot.hostName || "your host"}!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Rescue booking failed — please call the host directly.");
    } finally {
      setBookingSpot(null);
    }
  };

  const getDirectionsUrl = (spot: ChargingSpot) => {
    const coord = spotCoordinate(spot);
    if (coord) {
      return `https://www.google.com/maps/dir/?api=1&destination=${coord.lat},${coord.lng}`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      spot.address || spot.name || spot.city || "EV charging station"
    )}`;
  };

  const isNetworkSpot = (spot: ChargingSpot) =>
    Boolean((spot as ChargingSpot & { isNetworkStation?: boolean }).isNetworkStation);

  if (loading) {
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0E1015] text-neutral-100">
        <Loader2 className="h-8 w-8 animate-spin text-[#EF4444]" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-[#0E1015] text-white">
      <SEO
        title="ChargePush Rescue — Emergency EV Charging Access"
        description="Find urgent EV charging access when your battery is low. Locate nearby hosts and charging points to keep moving."
        canonical="/rescue"
      />

      {/* Ambient subtle red top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[360px] bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.16)_0%,rgba(220,38,38,0.03)_48%,transparent_75%)]"
      />

      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0E1015]/[0.92] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DC2626]/15 border border-[#DC2626]/35">
              <BatteryWarning className="h-5 w-5 text-[#EF4444]" />
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-display text-[15px] sm:text-[17px] font-bold tracking-[-0.02em] truncate">
                CHARGEPUSH <span className="text-[#EF4444]">RESCUE</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#DC2626]/20 border border-[#DC2626]/40 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#FECACA] shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444] animate-pulse" />
                SOS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div
              className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#DC2626]/30 bg-[#DC2626]/10 px-3 py-1.5 text-xs font-semibold text-[#FECACA]"
              title="Priority rescue window"
            >
              <Clock className="h-3.5 w-3.5 text-[#EF4444]" />
              <span className="font-display tabular-nums tracking-wide">{display}</span>
            </div>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-neutral-300 transition-colors hover:bg-white/15 hover:text-white"
              aria-label="Exit rescue mode"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-6 sm:pt-8 pb-20">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
          {/* LEFT COLUMN — Status, Emergency Actions & Battery Selector */}
          <div className="space-y-5 lg:sticky lg:top-[84px]">
            {/* Hero Urgency Card */}
            <section className="rounded-[24px] border border-[#DC2626]/30 bg-gradient-to-br from-[#231215] via-[#17181E] to-[#14171F] p-5 sm:p-6 shadow-[0_24px_60px_-24px_rgba(220,38,38,0.3)]">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FCA5A5]">
                  <AlertCircle className="h-3.5 w-3.5 text-[#EF4444]" /> Emergency Support
                </span>
                <span className="sm:hidden inline-flex items-center gap-1.5 rounded-full bg-[#DC2626]/20 border border-[#DC2626]/35 px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#FECACA]">
                  <Clock className="h-3 w-3 text-[#EF4444]" /> {display}
                </span>
              </div>

              <h1 className="font-display text-[30px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.06] text-white mb-2">
                Battery almost <span className="text-[#EF4444]">empty?</span>
              </h1>
              <p className="text-[14px] sm:text-[14.5px] text-neutral-300 leading-relaxed mb-5">
                We surfaced verified, open charging spots closest to you. Send a priority request or launch turn-by-turn directions in one tap.
              </p>

              {/* Quick Emergency Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href="tel:112"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] px-4 py-3 text-[13px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(220,38,38,0.55)] transition-colors"
                >
                  <PhoneCall className="h-4 w-4" /> Call 112 (Emergency)
                </a>
                <button
                  type="button"
                  onClick={handleShareLocation}
                  disabled={!activePos || sharing}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 hover:bg-white/15 px-4 py-3 text-[13px] font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Share2 className="h-4 w-4 text-[#42CFFF]" /> Share Live GPS
                </button>
              </div>
            </section>

            {/* Location & City Switcher */}
            <section className="rounded-[22px] border border-white/10 bg-[#151821] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-[13.5px] font-semibold text-white">
                  <MapPin className="h-4 w-4 text-[#42CFFF]" />
                  <span>
                    {stage === "locating"
                      ? "Finding your location…"
                      : source === "gps"
                        ? "Using live GPS location"
                        : city
                          ? `Showing spots near ${city.name}`
                          : "Select your city"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setRetryKey((k) => k + 1)}
                  disabled={stage === "locating"}
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-neutral-300 hover:bg-white/10 hover:text-white transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`h-3 w-3 ${stage === "locating" ? "animate-spin" : ""}`} />
                  Refresh
                </button>
              </div>

              {error && source === "city" && (
                <p className="text-[12px] text-neutral-400 mb-3">
                  GPS unavailable ({error}). Pick the closest city below to re-rank stations.
                </p>
              )}

              <div className="flex flex-wrap gap-2">
                {activeCities.map((c) => {
                  const selected = source === "city" && city?.slug === c.slug;
                  return (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => handleSelectCity(c)}
                      className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                        selected
                          ? "border-[#0878FF] bg-[#0878FF] text-white shadow-[0_8px_20px_-8px_rgba(8,120,255,0.65)]"
                          : "border-white/12 bg-white/5 text-neutral-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {c.name}
                    </button>
                  );
                })}
                {!manualCity && source === "gps" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#16A34A]/15 border border-[#16A34A]/30 px-3 py-1.5 text-[11.5px] font-semibold text-[#86EFAC]">
                    <Check className="h-3 w-3" /> GPS Locked
                  </span>
                )}
              </div>
            </section>

            {/* Battery Level Selector */}
            <section className="rounded-[22px] border border-white/10 bg-[#151821] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-[13.5px] font-semibold text-white">
                  <Battery className="h-4 w-4 text-[#EF4444]" />
                  Battery remaining
                </div>
                <span className="text-[11.5px] font-semibold text-neutral-400">
                  {battery ? `Est. ~${Math.round(rangeKm!)} km reach` : "All open spots"}
                </span>
              </div>

              {/* Subtle visual bar */}
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden mb-3.5">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    battery && battery <= 10
                      ? "bg-[#EF4444]"
                      : battery && battery <= 20
                        ? "bg-amber-500"
                        : "bg-[#0878FF]"
                  }`}
                  style={{ width: `${battery ? Math.min(100, battery * 2.5) : 100}%` }}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {BATTERY_LEVELS.map((pct) => {
                  const km = Math.round((pct / 10) * KM_PER_10_PERCENT);
                  const active = battery === pct;
                  return (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setBattery(active ? null : pct)}
                      className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-all ${
                        active
                          ? "border-[#EF4444] bg-[#DC2626] text-white shadow-[0_8px_20px_-8px_rgba(220,38,38,0.6)]"
                          : "border-white/12 bg-white/5 text-neutral-200 hover:border-white/25 hover:bg-white/10"
                      }`}
                    >
                      <span>{pct}%</span>
                      <span className={`text-[11px] font-normal ${active ? "text-red-100" : "text-neutral-400"}`}>
                        ~{km} km
                      </span>
                    </button>
                  );
                })}
                {battery !== null && (
                  <button
                    type="button"
                    onClick={() => setBattery(null)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-2 text-[12px] text-neutral-400 hover:text-white transition-colors"
                  >
                    <X className="h-3 w-3" /> Show all
                  </button>
                )}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN — Interactive Rescue Map, Ranked Spots & Safety Checklist */}
          <div className="space-y-5">
            {/* Rescue Map */}
            <section className="overflow-hidden rounded-[24px] border border-white/12 bg-[#151821] p-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)]">
              <div className="flex items-center justify-between px-3 py-2 text-[12px]">
                <span className="font-semibold text-neutral-200">
                  {stage === "locating"
                    ? "Scanning nearby chargers…"
                    : `${nearest.length} nearest open ${nearest.length === 1 ? "option" : "options"}`}
                </span>
                {rangeKm && (
                  <span className="text-[11px] font-medium text-neutral-400">
                    {outOfRangeFallback
                      ? `None inside ~${Math.round(rangeKm)} km`
                      : `Within ~${Math.round(rangeKm)} km`}
                  </span>
                )}
              </div>
              <div className="overflow-hidden rounded-[18px]">
                <ChargePushMap
                  spots={nearest.map((r) => r.spot)}
                  userLocationOverride={activePos}
                  height="280px"
                  emergencyMode={true}
                  className="border-0 shadow-none rounded-[18px]"
                />
              </div>
            </section>

            {/* Fallback warning when battery range has 0 spots */}
            {stage === "ready" && outOfRangeFallback && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-[13px] text-amber-100">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    No open spots within ~{Math.round(rangeKm!)} km. Showing the closest available options instead.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setBattery(null)}
                  className="rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 px-3 py-1 text-[11.5px] font-semibold text-amber-100 transition-colors"
                >
                  Clear filter
                </button>
              </div>
            )}

            {/* Loading Skeleton */}
            {stage === "locating" && (
              <div className="rounded-[22px] border border-white/10 bg-[#151821] p-8 flex flex-col items-center justify-center gap-3 text-center">
                <Loader2 className="h-7 w-7 animate-spin text-[#EF4444]" />
                <p className="text-sm font-medium text-neutral-300">Finding open charging spots near you…</p>
              </div>
            )}

            {/* Ranked Rescue Cards */}
            {stage === "ready" && nearest.length === 0 && (
              <div className="rounded-[22px] border border-white/10 bg-[#151821] p-8 text-center">
                <BatteryWarning className="h-8 w-8 text-neutral-500 mx-auto mb-3" />
                <p className="font-display font-bold text-lg text-white mb-1">No active open spots found</p>
                <p className="text-sm text-neutral-400 mb-4">
                  Try switching to a nearby city above or call 112 if you are in an unsafe location.
                </p>
              </div>
            )}

            {stage === "ready" &&
              nearest.map((rescue, idx) => {
                const isFirst = idx === 0;
                const network = isNetworkSpot(rescue.spot);
                const sent = doneIds.has(rescue.spot.id);
                const sending = bookingSpot?.spot.id === rescue.spot.id;

                return (
                  <article
                    key={rescue.spot.id}
                    className={`overflow-hidden rounded-[22px] border transition-colors ${
                      isFirst
                        ? "border-[#EF4444]/60 bg-gradient-to-br from-[#1D1518] to-[#151821] shadow-[0_18px_46px_-22px_rgba(220,38,38,0.4)]"
                        : "border-white/10 bg-[#151821]"
                    }`}
                  >
                    {isFirst && (
                      <div className="flex items-center justify-between gap-2 border-b border-[#EF4444]/25 bg-[#DC2626]/15 px-4 sm:px-5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#FECACA]">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#EF4444]" /> Priority pick — closest open
                        </span>
                        <span className="text-[#FCA5A5]">#{idx + 1}</span>
                      </div>
                    )}

                    <div className="p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3 mb-1.5">
                        <h2 className="font-display text-[18px] sm:text-[19px] font-bold leading-snug text-white">
                          {rescue.spot.name || "Charging spot"}
                        </h2>
                        <span className="shrink-0 rounded-full bg-[#DC2626]/20 border border-[#DC2626]/35 px-3 py-1 text-[12px] font-bold text-[#FECACA] tabular-nums">
                          {rescue.distanceLabel}
                        </span>
                      </div>

                      <p className="text-[13px] text-neutral-400 mb-3.5 leading-relaxed">
                        {rescue.spot.hostName ? `${rescue.spot.hostName} · ` : ""}
                        {rescue.spot.address || rescue.spot.city || "India"}
                      </p>

                      <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] text-neutral-200 mb-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 font-semibold">
                          <Zap className="h-3.5 w-3.5 text-[#42CFFF]" />
                          {network && !rescue.spot.pricePerHour
                            ? "Pay at Station"
                            : rescue.spot.pricePerHour
                              ? `₹${rescue.spot.pricePerHour}/hr`
                              : "Free"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-neutral-300">
                          <Clock className="h-3.5 w-3.5 text-neutral-400" />
                          {rescue.spot.openHours || "24/7"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/15 border border-[#16A34A]/30 px-2.5 py-1 text-[11.5px] font-semibold text-[#86EFAC]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" /> Open now
                        </span>
                      </div>

                      {/* Primary + Emergency quick actions */}
                      <div className="flex flex-wrap items-center gap-2">
                        {sent ? (
                          <div className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A]/20 border border-[#16A34A]/40 px-4 py-3 text-[13.5px] font-semibold text-[#86EFAC]">
                            <Check className="h-4 w-4" /> Priority request sent
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleRescue(rescue)}
                            disabled={bookingSpot !== null}
                            className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] active:scale-[0.99] px-5 py-3 text-[13.5px] font-bold text-white shadow-[0_12px_26px_-10px_rgba(220,38,38,0.55)] transition-all disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {sending ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Zap className="h-4 w-4 fill-current" />
                            )}
                            Get Emergency Charge
                          </button>
                        )}

                        <a
                          href={getDirectionsUrl(rescue.spot)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/10 hover:bg-[#0878FF] hover:border-[#0878FF] px-4 py-3 text-[13px] font-semibold text-white transition-colors"
                        >
                          <Navigation className="h-3.5 w-3.5" /> Navigate
                        </a>

                        {rescue.spot.hostPhone && (
                          <a
                            href={`tel:${rescue.spot.hostPhone}`}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-neutral-200 transition-colors hover:border-[#EF4444]/60 hover:bg-[#DC2626]/20 hover:text-white"
                            aria-label={`Call ${rescue.spot.hostName || "host"}`}
                          >
                            <Phone className="h-4 w-4" />
                          </a>
                        )}

                        {rescue.spot.hostPhone && (
                          <a
                            href={`https://wa.me/${rescue.spot.hostPhone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                              "EMERGENCY — stranded EV rider on ChargePush, heading to your spot now!"
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-neutral-200 transition-colors hover:border-[#16A34A] hover:bg-[#16A34A]/20 hover:text-[#86EFAC]"
                            aria-label="Message host on WhatsApp"
                          >
                            <MessageCircle className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}

            {/* Calm Safety Checklist */}
            <section className="rounded-[22px] border border-amber-500/25 bg-[#191612] p-5">
              <div className="flex items-center gap-2 text-amber-400 mb-3.5">
                <LifeBuoy className="h-4 w-4" />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.14em]">
                  While you wait — safety first
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {SAFETY_TIPS.map((tip) => (
                  <div
                    key={tip.title}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5"
                  >
                    <p className="font-display text-[13.5px] font-bold text-white mb-0.5">{tip.title}</p>
                    <p className="text-[12.5px] text-neutral-400 leading-relaxed">{tip.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
