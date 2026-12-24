import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, MapPin, Star, Trash2, ExternalLink } from "lucide-react";
import { getFavorites, unsaveSpot } from "@/lib/favoritesService";
import { useAuth } from "@/components/Auth/AuthProvider";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import AuthenticatedRoute from "@/components/AuthenticatedRoute";

export default function SavedSpots() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [version, setVersion] = useState(0);
  const [tabFilter, setTabFilter] = useState("saved");

  const favorites = useMemo(() => {
    void version;
    return getFavorites(user?.uid ?? "");
  }, [user, version]);

  const handleRemove = (id: string) => {
    unsaveSpot(user?.uid ?? "", id);
    setVersion((v) => v + 1);
    toast({ title: "Spot removed from saved" });
  };

  return (
    <AuthenticatedRoute>
      <SEO
        title="Saved Charging Spots | ChargePush"
        description="Your saved EV charging spots, ready for quick booking. ChargePush keeps your favorite neighborhood charging points in one place."
      />
      <div className="min-h-screen bg-[#FAFAFC] pt-24 pb-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2.5">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF]">
                Account
              </span>
              <span className="w-10 h-px bg-[#0878FF]/45" aria-hidden="true" />
            </div>
            <h1 className="font-display font-bold text-[32px] sm:text-[42px] text-[#111318] tracking-[-0.03em] mb-2">
              Saved <span className="text-[#0878FF]">Spots</span>
            </h1>
            <p className="text-[#555F70] text-[15px] max-w-xl">
              Your personal charging shortlist. Saved spots stay here across sessions so your favorite neighborhood outlets are one tap away.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EEF0F4] border border-[#DCE2EB] mb-8">
            {[
              { id: "saved", label: "Saved" },
              { id: "recent", label: "Recent" },
              { id: "frequent", label: "Frequently Used" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setTabFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  tabFilter === tab.id
                    ? "bg-[#0878FF] text-white shadow-sm"
                    : "text-[#4C5566] hover:text-[#111318]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {favorites.length === 0 ? (
            <div className="rounded-[24px] border border-[#E2E6ED] bg-white p-12 text-center max-w-lg mx-auto shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h2 className="font-display font-bold text-2xl text-[#111318] mb-2">Nothing saved yet.</h2>
              <p className="text-[#555F70] text-sm mb-6">
                Tap the heart icon on any charging spot card to bookmark it for quick access.
              </p>
              <Button onClick={() => navigate("/spots")} className="bg-[#0878FF] hover:bg-[#0666DC] text-white border-0 font-semibold px-7 py-3 h-auto rounded-full shadow-[0_12px_28px_-10px_rgba(8,120,255,0.55)]">
                <MapPin className="w-4 h-4 mr-2" /> Find Chargers
              </Button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {favorites.map((spot) => (
                <div
                  key={spot.id}
                  className="group rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-display font-semibold text-lg text-foreground leading-tight">
                      {spot.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleRemove(spot.id)}
                      aria-label={`Remove ${spot.name} from saved`}
                      className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-sm text-muted-foreground mb-1">Hosted by {spot.host}</div>
                  <div className="flex items-center gap-2 text-sm mb-4 mt-auto">
                    {spot.pricePerHour ? (
                      <span className="font-bold text-foreground">₹{spot.pricePerHour}/hr</span>
                    ) : null}
                    {spot.city ? <span className="text-muted-foreground">· {spot.city}</span> : null}
                    {spot.lat && spot.lng ? (
                      <a
                        href={`https://www.google.com/maps?q=${spot.lat},${spot.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary hover:underline ml-auto"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Map
                      </a>
                    ) : null}
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => {
                      localStorage.setItem("voltsetu:returnToSaved", "1");
                      navigate("/spots");
                    }}
                    className="w-full rounded-xl"
                  >
                    <Star className="w-4 h-4" /> Find on map
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AuthenticatedRoute>
  );
}
