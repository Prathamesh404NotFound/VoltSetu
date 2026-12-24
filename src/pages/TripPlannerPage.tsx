/**
 * ChargePush Route Planner — dedicated standalone page.
 * Preserves existing geocoding, corridor matching, and spot selection logic.
 */
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Navigation2, Loader2, MapPinned, IndianRupee, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/landing/PageHero";
import CTABanner from "@/components/CTABanner";
import ResponsiveContainer from "@/components/ui/responsive-container";
import { Button } from "@/components/ui/button";
import { TripPlannerPanel, type TripSpot } from "@/components/TripPlannerPanel";
import { getAllChargingSpots } from "@/lib/hostRegistration";
import { getAllNetworkStations, mergeNetworkStations } from "@/lib/networkStationsService";
import { toast } from "sonner";

export default function TripPlannerPage() {
  const [spots, setSpots] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpot, setSelectedSpot] = useState<any | null>(null);

  useEffect(() => {
    Promise.all([getAllChargingSpots(), getAllNetworkStations()])
      .then(([data, net]) =>
        setSpots(
          mergeNetworkStations(data, net).map((s: any) => ({
            ...s,
            lat: s.coordinates?.lat,
            lng: s.coordinates?.lng,
            isAvailable: s.availableHours === undefined,
          }))
        )
      )
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load charging spots");
      })
      .finally(() => setLoading(false));
  }, []);

  const tripSpots: TripSpot[] = useMemo(
    () =>
      spots.map((s) => ({
        id: s.id,
        name: s.name,
        lat: s.lat,
        lng: s.lng,
        pricePerHour: s.pricePerHour,
        city: s.city,
        isAvailable: s.isAvailable,
      })),
    [spots]
  );

  if (selectedSpot) {
    return (
      <div className="pt-24 pb-16 min-h-screen bg-[#FAFAFC]">
        <SEO title={`${selectedSpot.name} — ChargePush Route`} description={`Charging stop on your route: ${selectedSpot.name}.`} />
        <ResponsiveContainer size="xl" className="py-6">
          <button
            type="button"
            onClick={() => setSelectedSpot(null)}
            className="inline-flex items-center gap-1.5 text-sm text-[#4C5566] hover:text-[#111318] mb-5 font-semibold"
          >
            <ArrowRight className="w-4 h-4 rotate-180" /> Back to ChargePush Route
          </button>
          <div className="rounded-[24px] border border-[#E2E6ED] bg-white p-6 sm:p-8 shadow-sm max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0878FF] mb-1.5">
              Route Stop
            </p>
            <h1 className="font-display font-bold text-2xl text-[#111318] mb-1">{selectedSpot.name}</h1>
            <p className="text-sm text-[#555F70] mb-6">
              {selectedSpot.city ?? "India"} · ₹{selectedSpot.pricePerHour ?? 10}/hr
            </p>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setSelectedSpot(null)} variant="outline" size="sm" className="rounded-full font-semibold px-5">
                Keep planning
              </Button>
              <Button asChild size="sm" className="rounded-full font-semibold px-5 bg-[#0878FF] hover:bg-[#0666DC] text-white">
                <Link to="/spots">Browse all charging access</Link>
              </Button>
            </div>
          </div>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#111318]">
      <SEO
        title="ChargePush Route Planner — Plan EV Charging Along Your Journey"
        description="Enter your starting point and destination. ChargePush Route surfaces verified EV charging access directly along your drive so you can charge and keep moving."
      />

      <PageHero
        eyebrow="Route Planner"
        title={
          <>
            Charge <span className="text-[#0878FF]">along the way.</span>
          </>
        }
        subtitle="Plan your journey and discover charging spots that fit directly along your route."
        align="center"
        compact
      />

      <section className="py-12 sm:py-16 min-h-[45vh]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="rounded-[24px] bg-white border border-[#E2E6ED] p-4 sm:p-6 shadow-[0_14px_34px_-18px_rgba(17,19,24,0.12)]">
            {loading ? (
              <div className="flex items-center justify-center gap-2 text-[#555F70] py-16 font-medium">
                <Loader2 className="w-5 h-5 animate-spin text-[#0878FF]" /> Loading ChargePush Network…
              </div>
            ) : (
              <TripPlannerPanel spots={tripSpots} onPickSpot={setSelectedSpot} />
            )}
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            <div className="rounded-[20px] border border-[#E2E6ED] bg-white p-5">
              <div className="w-9 h-9 rounded-xl bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center mb-3">
                <Navigation2 className="w-4 h-4" />
              </div>
              <p className="font-display font-bold text-[15px] text-[#111318] mb-1">Route Corridor Matching</p>
              <p className="text-[13px] text-[#555F70] leading-relaxed">
                Charging spots matched against driving corridors so every result is on your way.
              </p>
            </div>
            <div className="rounded-[20px] border border-[#E2E6ED] bg-white p-5">
              <div className="w-9 h-9 rounded-xl bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center mb-3">
                <IndianRupee className="w-4 h-4" />
              </div>
              <p className="font-display font-bold text-[15px] text-[#111318] mb-1">Transparent Pricing</p>
              <p className="text-[13px] text-[#555F70] leading-relaxed">
                Upfront rates shown per session and distance so you pick the best stop.
              </p>
            </div>
            <div className="rounded-[20px] border border-[#E2E6ED] bg-white p-5">
              <div className="w-9 h-9 rounded-xl bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center mb-3">
                <MapPinned className="w-4 h-4" />
              </div>
              <p className="font-display font-bold text-[15px] text-[#111318] mb-1">Unified Network</p>
              <p className="text-[13px] text-[#555F70] leading-relaxed">
                Home hosts and charging spots integrated into one unified route planner.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        variant="dark"
        title="Charge. Push. Go."
        subtitle="ChargePush Route keeps every EV journey moving with accessible charging spots along the way."
      />
    </div>
  );
}
