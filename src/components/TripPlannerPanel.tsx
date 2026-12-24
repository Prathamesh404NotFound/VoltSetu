/* ChargePush Trip Planner Panel — editorial styling matching landing system.
 * Rider enters start & destination; geocodes via Nominatim, fetches OSRM route,
 * and lists ChargePush spots within the corridor ranked by distance.
 */
import { useState } from "react";
import { MapPin, Navigation2, Loader2, Crosshair, Clock, MapPinned, ArrowRight } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useT } from "@/lib/i18n";
import {
  geocodeAddress,
  findSpotsOnRoute,
  type LatLng,
} from "@/lib/tripPlannerService";
import { pricePerKmRs } from "@/lib/rideCostService";

export type TripSpot = {
  id: string;
  name: string;
  lat?: number;
  lng?: number;
  pricePerHour?: number;
  city?: string;
  isAvailable?: boolean;
};

interface TripPlannerPanelProps {
  spots: TripSpot[];
  onPickSpot: (spot: TripSpot) => void;
}

export function TripPlannerPanel({ spots, onPickSpot }: TripPlannerPanelProps) {
  const t = useT();
  const [startQuery, setStartQuery] = useState("");
  const [endQuery, setEndQuery] = useState("");
  const [myLocLoading, setMyLocLoading] = useState(false);
  const [corridor, setCorridor] = useState(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ routeSpots: import("@/lib/tripPlannerService").RouteSpot[]; totalKm: number } | null>(null);

  async function handlePlan() {
    setError(null);
    setResult(null);
    if (!startQuery.trim() || !endQuery.trim()) {
      setError("Please enter both a start point and a destination");
      return;
    }
    setLoading(true);
    try {
      const [start, end] = await Promise.all([
        geocodeAddress(startQuery),
        geocodeAddress(endQuery),
      ]);
      if (!start || !end) {
        setError(
          "Could not find one of the locations. Try a more specific address or place name."
        );
        setLoading(false);
        return;
      }
      const indexed = spots.filter((s) => s.lat != null && s.lng != null);
      if (indexed.length === 0) {
        setError("No charging spots with locations are loaded yet. Please wait and try again.");
        setLoading(false);
        return;
      }
      const res = await findSpotsOnRoute(start as LatLng, end as LatLng, indexed, corridor);
      setResult({
        routeSpots: res.routeSpots,
        totalKm: res.totalKm,
      });
      if (res.routeSpots.length === 0) {
        setError(t("trip.noSpots"));
      }
    } catch {
      setError("Something went wrong planning the route. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function useMyLocation() {
    if (myLocLoading) return;
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setMyLocLoading(true);
    try {
      const pos = await new Promise<GeolocationPosition>((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000 })
      );
      setStartQuery(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
    } catch {
      setError("Location access was denied — type a place name instead (e.g. Kolhapur, Maharashtra).");
    } finally {
      setMyLocLoading(false);
    }
  }

  return (
    <div className="rounded-[22px] border border-[#E2E6ED] bg-[#FAFAFC] p-4 sm:p-5">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-xl bg-[#0878FF]/10 text-[#0878FF] flex items-center justify-center shrink-0">
          <Navigation2 className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-display font-bold text-[15.5px] text-[#111318] leading-tight">
            {t("trip.title")}
          </h2>
          <p className="text-[12px] text-[#646E80] hidden sm:block">
            {t("trip.subtitle")}
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="relative">
          <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0878FF]" />
          <input
            value={startQuery}
            onChange={(e) => setStartQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handlePlan()}
            placeholder={t("trip.start") + " (e.g. Kolhapur)"}
            className="w-full rounded-full border border-[#DCE2EB] bg-white pl-10 pr-10 py-3 text-sm text-[#111318] placeholder:text-[#8A94A6] outline-none focus:border-[#0878FF] focus:ring-2 focus:ring-[#0878FF]/20 transition-all"
          />
          <button
            type="button"
            onClick={useMyLocation}
            disabled={myLocLoading}
            title="Use my current location as start"
            aria-label="Use my current location as start"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#646E80] hover:text-[#0878FF] hover:bg-[#EEF0F4] transition-colors"
          >
            {myLocLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Crosshair className="w-3.5 h-3.5" />}
          </button>
        </div>
        <div className="relative">
          <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#111318]" />
          <input
            value={endQuery}
            onChange={(e) => setEndQuery(e.target.value)}
            placeholder={t("trip.destination") + " (e.g. Sangli)"}
            onKeyDown={(e) => e.key === "Enter" && handlePlan()}
            className="w-full rounded-full border border-[#DCE2EB] bg-white pl-10 pr-4 py-3 text-sm text-[#111318] placeholder:text-[#8A94A6] outline-none focus:border-[#0878FF] focus:ring-2 focus:ring-[#0878FF]/20 transition-all"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-48 bg-white border border-[#E2E6ED] rounded-full px-4 py-2">
          <span className="text-[12px] font-medium text-[#646E80] whitespace-nowrap">{t("trip.corridor")}</span>
          <Slider
            value={[corridor]}
            min={1}
            max={10}
            step={1}
            onValueChange={(v) => setCorridor(v[0])}
            className="flex-1"
            aria-label="Corridor radius in kilometers"
          />
          <span className="text-[12px] font-bold text-[#111318] w-10 text-right">{corridor} km</span>
        </div>
        <button
          type="button"
          onClick={handlePlan}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.98] text-white text-[13.5px] font-semibold shadow-[0_10px_24px_-8px_rgba(8,120,255,0.52)] transition-all disabled:opacity-60 shrink-0"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation2 className="w-4 h-4" />}
          {t("trip.plan")}
        </button>
      </div>

      {error && (
        <p className="mt-3 text-[12.5px] font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-5 pt-4 border-t border-[#E2E6ED]">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[14px] font-bold text-[#111318]">
              {result.routeSpots.length} {t("trip.spotsFound")}
            </p>
            <p className="text-[12px] text-[#646E80]">
              {t("trip.distance")}: <span className="font-bold text-[#111318]">{result.totalKm} km</span>
            </p>
          </div>
          <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {result.routeSpots.map((rs) => (
              <li
                key={rs.spot.id}
                className="flex items-center gap-3 rounded-2xl border border-[#E2E6ED] bg-white px-4 py-3 text-sm hover:border-[#0878FF]/40 transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center shrink-0">
                  <MapPinned className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-[#111318] truncate">{rs.spot.name}</p>
                    {rs.spot.isAvailable !== false && (
                      <Clock className="w-3 h-3 text-[#16A34A] shrink-0" title="Open now" />
                    )}
                  </div>
                  <p className="text-[12px] text-[#646E80]">
                    {rs.spot.city ? `${rs.spot.city} · ` : ""}
                    {rs.distanceFromStartKm} km from start · {rs.minDistanceToRouteKm} km off route
                    {rs.spot.pricePerHour ? ` · ₹${pricePerKmRs(rs.spot.pricePerHour)?.toFixed(2) ?? "—"}/km` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onPickSpot(rs.spot as TripSpot)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#0878FF]/10 hover:bg-[#0878FF] text-[#0878FF] hover:text-white text-[11.5px] font-semibold transition-colors whitespace-nowrap"
                >
                  Select
                  <ArrowRight className="w-3 h-3" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
