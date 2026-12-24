/* ChargePush Rewards page.
 *
 * Shows points, level, badges and streak. Pure read-side derivation — no
 * loyalty database, so nothing can be corrupted or abused.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Zap, Leaf, Flame, Star, Trophy, Loader2, Award, Share2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isDark } from "@/lib/theme";
import { Badge } from "@/components/ui/badge";
import { getLoyaltyProfile, BADGES, type LoyaltyProfile } from "@/lib/loyaltyService";
import { useAuth } from "@/components/Auth/AuthProvider";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

const BADGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  zap: Zap,
  leaf: Leaf,
  fire: Flame,
  star: Star,
  trophy: Trophy,
};

async function shareImpact(co2Kg: number, level: number) {
  const text = `I've saved ${co2Kg} kg of CO₂ charging my EV on ChargePush — find charging access near you at https://chargepush.com #ChargePush #KeepMoving ⚡`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "My ChargePush Impact", text });
      return;
    } catch {
      /* cancelled / unsupported */
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    toast.success("Impact message copied — paste it anywhere!");
  } catch {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
}

export default function Loyalty() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<LoyaltyProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getLoyaltyProfile(user.id)
      .then(setProfile)
      .finally(() => setLoading(false));
  }, [user]);

  return (
    <div className="container mx-auto px-4 py-8">
      <SEO
        title="ChargePush Rewards — Earn Points & Level Up"
        description="Track your ChargePush rewards, badges, and charging streak."
        noindex
      />
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF]">
              Rewards
            </span>
            <span className="w-10 h-px bg-[#0878FF]/45" aria-hidden="true" />
          </div>
          <h1 className="font-display font-bold text-[32px] sm:text-[40px] text-[#111318] tracking-[-0.03em]">
            ChargePush <span className="text-[#0878FF]">Rewards</span>
          </h1>
          <p className="text-[#555F70] text-[14.5px] mt-1">
            Earn points for every session. Charge often, save CO₂, collect badges.
          </p>
        </div>
        {profile && (
          <Badge className="bg-[#111318] text-white px-4 py-1.5 text-xs font-bold rounded-full border-0">
            Level {profile.level} Rider
          </Badge>
        )}
      </div>

      {loading || !profile ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Points + streak row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="rounded-[22px] bg-white border-[#E2E6ED] shadow-[0_10px_28px_-18px_rgba(17,19,24,0.12)]">
              <CardContent className="p-5 flex flex-col gap-1">
                <Zap className="w-5 h-5 text-[#0878FF] mb-1" />
                <p className="font-display text-3xl font-bold text-[#111318]">{profile.points}</p>
                <p className="text-xs font-medium text-[#555F70]">Loyalty points</p>
                <p className="text-[10px] text-[#646E80]">10/session · +5 for on-time ratings</p>
              </CardContent>
            </Card>
            <Card className="rounded-[22px] bg-white border-[#E2E6ED] shadow-[0_10px_28px_-18px_rgba(17,19,24,0.12)]">
              <CardContent className="p-5 flex flex-col gap-1">
                <Award className="w-5 h-5 text-[#16A34A] mb-1" />
                <p className="font-display text-3xl font-bold text-[#111318]">{profile.badges.length}</p>
                <p className="text-xs font-medium text-[#555F70]">Badges earned</p>
                <p className="text-[10px] text-[#646E80]">of {Object.keys(BADGES).length} available</p>
              </CardContent>
            </Card>
            <Card className="rounded-[22px] bg-white border-[#E2E6ED] shadow-[0_10px_28px_-18px_rgba(17,19,24,0.12)]">
              <CardContent className="p-5 flex flex-col gap-1">
                <Leaf className="w-5 h-5 mb-1 text-[#16A34A]" />
                <p className="font-display text-3xl font-bold text-[#111318]">{profile.co2Kg} kg</p>
                <p className="text-xs font-medium text-[#555F70]">CO₂ saved vs petrol</p>
                <p className="text-[10px] text-[#646E80]">~4 kg per completed session</p>
              </CardContent>
            </Card>
            <Card className="rounded-[22px] bg-white border-[#E2E6ED] shadow-[0_10px_28px_-18px_rgba(17,19,24,0.12)]">
              <CardContent className="p-5 flex flex-col gap-1">
                <Flame className="w-5 h-5 text-orange-500 mb-1" />
                <p className="font-display text-3xl font-bold text-[#111318]">{profile.streakWeeks}</p>
                <p className="text-xs font-medium text-[#555F70]">Week streak</p>
                <p className="text-[10px] text-[#646E80]">Consecutive weeks with a session</p>
              </CardContent>
            </Card>
          </div>

          {/* Badge grid */}
          <Card className="rounded-[22px] bg-white border-[#E2E6ED] overflow-hidden shadow-[0_10px_28px_-18px_rgba(17,19,24,0.12)]">
            <CardHeader className="bg-[#EEF0F4]/70 border-b border-[#E2E6ED]">
              <CardTitle className="font-display text-lg text-[#111318]">Badge Collection</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {Object.values(BADGES).map((badge) => {
                  const earned = profile.badges.some((b) => b.id === badge.id);
                  const Icon = BADGE_ICONS[badge.icon];
                  return (
                    <div
                      key={badge.id}
                      className={`relative flex flex-col items-center text-center p-4 rounded-xl border transition-all duration-300 ${
                        earned
                          ? (isDark() ? "border-[hsl(var(--ev-green))]/50 bg-[hsl(var(--ev-green))]/10 shadow-sm hover:-translate-y-0.5" : "border-ev-green bg-ev-green/5 shadow-sm hover:-translate-y-0.5")
                          : "border-border bg-muted/30 opacity-50 grayscale"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${earned ? "gradient-green" : "bg-muted"}`}>
                        <Icon className={`w-5 h-5 ${earned ? "text-white" : "text-muted-foreground"}`} />
                      </div>
                      <p className="text-xs font-semibold">{badge.label}</p>
                      <p className="text-[10px] text-muted-foreground mt-1">{badge.description}</p>
                      {!earned && <span className="absolute top-2 right-2 text-[9px] font-bold text-muted-foreground">LOCKED</span>}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Round 20: shareable CO2 impact card */}
          {profile.co2Kg > 0 && (
            <Card className="rounded-2xl overflow-hidden">
              <CardContent className="p-5 flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full gradient-green flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-lg">Your green impact</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  You've saved <span className={`font-bold ${isDark() ? "text-[hsl(var(--ev-green))]" : "text-green-600"}`}>{profile.co2Kg} kg of CO₂</span> versus a petrol scooter — that's {profile.co2Kg >= 50 ? "a whole tree's worth of cleaning" : "a real dent in pollution"}.
                </p>
                <Button variant="outline" size="sm" className="rounded-full bg-white border-[#D4DBE6] text-[#111318] hover:bg-[#EEF0F4] gap-1.5 mt-1 px-5" onClick={() => shareImpact(profile.co2Kg, profile.level)}>
                  <Share2 className="w-3.5 h-3.5 text-[#0878FF]" /> Share my impact
                </Button>
              </CardContent>
            </Card>
          )}
          <p className="text-center text-xs text-muted-foreground">
            Points and badges are calculated automatically from your completed sessions and host ratings.
            Charge more to level up — every 100 points = 1 level.
          </p>
        </div>
      )}
    </div>
  );
}
