import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  MapPin,
  Navigation,
  Home,
  Smartphone,
  Coffee,
  Sparkles,
} from "lucide-react";
import BackgroundImageTrack from "@/components/landing/BackgroundImageTrack";
import heroMotorcycle from "@/assets/landing/hero-motorcycle.webp";
import chargePushWatermark from "@/assets/landing/chargepush-watermark.png";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Subtle GPU mouse parallax for desktop depth
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 });

  const bikeX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const bikeY = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const markX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const markY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleKnowMore = () => {
    const aboutEl = document.getElementById("about");
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative cp-hero-canvas overflow-x-clip flex flex-col justify-between pt-[72px] sm:pt-[80px] lg:pt-[74px] lg:h-[100svh] lg:min-h-[620px] lg:max-h-[1080px]"
    >
      {/* Layer 1: Faint oversized ChargePush arrow motif (quiet, never competes) */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: markX, y: markY }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-[-10%] sm:right-[-4%] lg:right-[-1%] top-14 lg:top-10 w-[260px] sm:w-[400px] lg:w-[560px] xl:w-[660px] z-[1] opacity-[0.06] sm:opacity-[0.08] lg:opacity-[0.09]"
      >
        <img
          src={chargePushWatermark}
          alt=""
          className="w-full h-auto object-contain"
        />
      </motion.div>

      {/* Subtle electric-blue ambient studio spotlight behind the motorcycle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[14%] -translate-x-1/2 w-[540px] sm:w-[760px] lg:w-[920px] h-[300px] sm:h-[380px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(8,120,255,0.11)_0%,rgba(66,207,255,0.05)_42%,transparent_72%)] blur-2xl z-[2]"
      />

      {/* Visual Priority 1 & 3: Existing headline "Charge. Push. Go." + CTAs + Quiet Nearby card */}
      <div className="relative z-20 shrink-0 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-1 sm:pt-2.5 lg:pt-2">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 lg:gap-8">
          <div className="space-y-2.5 sm:space-y-3">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="font-display font-semibold text-[13px] sm:text-[14px] tracking-[0.01em] text-[#2A313E]">
                EV Mobility. Made Smarter.
              </span>
              <span className="w-12 h-px bg-[#9AA5B8]/60" aria-hidden="true" />
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-[44px] sm:text-[62px] md:text-[70px] lg:text-[clamp(3.6rem,5.8vw,5.6rem)] text-[#111318] leading-[0.98] tracking-[-0.04em]"
            >
              Charge. Push.{" "}
              <span className="text-[#0878FF]">Go.</span>
            </motion.h1>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 sm:gap-5 pt-0.5"
            >
              <Link
                to="/spots"
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.98] text-white font-semibold text-[14.5px] shadow-[0_12px_28px_-10px_rgba(8,120,255,0.58)] hover:shadow-[0_16px_34px_-10px_rgba(8,120,255,0.68)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] focus-visible:ring-offset-2"
              >
                Get Started
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={handleKnowMore}
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#111318] hover:text-[#0878FF] border-b-[1.5px] border-[#111318]/40 hover:border-[#0878FF] pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] focus-visible:ring-offset-4 rounded-sm"
              >
                Know More
              </button>
            </motion.div>
          </div>

          {/* Floating Panel 1: Find Nearby Charging (lighter weight, tucked cleanly upper-right) */}
          <div className="hidden lg:flex shrink-0">
            <Link
              to="/spots"
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.90] hover:bg-white border border-[#E4E9F1] shadow-[0_10px_28px_-16px_rgba(17,19,24,0.18)] hover:shadow-[0_14px_32px_-16px_rgba(8,120,255,0.24)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
            >
              <div className="w-8 h-8 rounded-xl bg-[#0878FF]/10 group-hover:bg-[#0878FF] text-[#0878FF] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <Zap className="w-4 h-4 fill-current" />
              </div>
              <div className="min-w-0 pr-0.5">
                <p className="font-display font-semibold text-[13px] text-[#111318] leading-tight">
                  Find Nearby Charging
                </p>
                <p className="text-[11px] text-[#6A7487] leading-tight mt-0.5">
                  Explore available options
                </p>
              </div>
              <MapPin className="w-3.5 h-3.5 text-[#0878FF] shrink-0" />
            </Link>
          </div>
        </div>
      </div>

      {/* Independent Layered Hero Stage */}
      <div className="relative flex-1 min-h-[290px] sm:min-h-[360px] lg:min-h-0 w-full flex flex-col justify-end mt-3 sm:mt-4 lg:mt-0">
        {/* Layer 2: Completely independent, quiet right-to-left moving card background */}
        <div className="relative z-10 w-full pb-12 sm:pb-14 lg:pb-16">
          <BackgroundImageTrack speed="38s" />
        </div>

        {/* Layer 3: Subtle minimalist reflective studio floor + refined electric-blue horizon line */}
        <div
          className="pointer-events-none relative z-[12] -mt-12 sm:-mt-14 lg:-mt-16 h-12 sm:h-16 lg:h-16 w-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#ECEFF4]/0 via-[#DDE3EC]/62 to-[#D4DCE8]/82" />
          <div className="cp-floor-line absolute top-1/2 -translate-y-1/2 left-[-6%] right-[-6%] h-[1.5px] opacity-85" />
          <div className="absolute top-1/2 -translate-y-1/2 left-[18%] right-[18%] h-[12px] bg-[#0878FF]/14 blur-xl" />
        </div>

        {/* Layer 4 (Visual Priority 2): Foreground Dominant Electric Motorcycle */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: bikeX, y: bikeY }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-1.5 sm:bottom-2.5 lg:bottom-2 z-30 flex items-end justify-center px-2 sm:px-6 h-[95%] lg:h-[99%]"
        >
          <div className="relative h-full w-full flex items-end justify-center">
            {/* Clean layered floor contact shadows directly beneath tires */}
            <div
              className="pointer-events-none absolute bottom-[2%] left-1/2 -translate-x-1/2 w-[min(520px,74%)] h-5 sm:h-7 rounded-[100%] bg-[#111318]/44 blur-xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-[1.5%] left-1/2 -translate-x-1/2 w-[min(360px,50%)] h-3 sm:h-4 rounded-[100%] bg-[#111318]/55 blur-md"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-[1%] left-1/2 -translate-x-1/2 w-[min(420px,58%)] h-4 rounded-[100%] bg-[#0878FF]/22 blur-lg"
              aria-hidden="true"
            />
            <img
              src={heroMotorcycle}
              alt="Matte graphite electric motorcycle with electric-blue highlights representing ChargePush mobility"
              fetchPriority="high"
              decoding="async"
              className="relative z-10 h-full max-h-[340px] sm:max-h-[400px] lg:max-h-[490px] xl:max-h-[590px] w-auto max-w-[94vw] sm:max-w-[80vw] lg:max-w-[740px] object-contain drop-shadow-[0_22px_34px_rgba(17,19,24,0.28)] select-none"
            />
          </div>
        </motion.div>

        {/* Layer 5: Quiet, intentional desktop floating panels well clear of bike & headline */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 z-40 max-w-[1380px] mx-auto px-8 lg:px-12">
          <Link
            to="/route"
            className="pointer-events-auto group absolute left-8 xl:left-12 bottom-6 xl:bottom-8 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/[0.92] hover:bg-white border border-[#E4E9F1] shadow-[0_10px_28px_-16px_rgba(17,19,24,0.2)] hover:shadow-[0_14px_32px_-16px_rgba(8,120,255,0.24)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
          >
            <div className="w-8 h-8 rounded-xl bg-[#EEF0F4] group-hover:bg-[#0878FF] text-[#0878FF] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <Navigation className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="font-display font-semibold text-[12.5px] text-[#111318] leading-tight">
                Smart Route
              </p>
              <p className="text-[10.5px] text-[#6A7487] leading-tight mt-0.5">
                Plan charging stops
              </p>
            </div>
          </Link>

          <Link
            to="/host"
            className="pointer-events-auto group absolute right-8 xl:right-12 bottom-6 xl:bottom-8 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/[0.92] hover:bg-white border border-[#E4E9F1] shadow-[0_10px_28px_-16px_rgba(17,19,24,0.2)] hover:shadow-[0_14px_32px_-16px_rgba(8,120,255,0.24)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
          >
            <div className="w-8 h-8 rounded-xl bg-[#111318] group-hover:bg-[#0878FF] text-white flex items-center justify-center shrink-0 transition-colors">
              <Home className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="font-display font-semibold text-[12.5px] text-[#111318] leading-tight">
                Become a Charging Partner
              </p>
              <p className="text-[10.5px] text-[#6A7487] leading-tight mt-0.5">
                Earn from your available space
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Bottom Additional Services Row + Mobile/Tablet Floating Panels */}
      <div className="relative z-30 shrink-0 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pb-3 sm:pb-3.5 pt-1.5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-2.5 lg:hidden">
          <Link
            to="/spots"
            className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/[0.94] border border-[#E4E9F1] shadow-[0_8px_20px_-14px_rgba(17,19,24,0.16)]"
          >
            <div className="w-8 h-8 rounded-xl bg-[#0878FF]/10 text-[#0878FF] flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 fill-current" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-semibold text-[12.5px] text-[#111318] leading-tight truncate">
                Find Nearby Charging
              </p>
              <p className="text-[10.5px] text-[#6A7487] leading-tight mt-0.5 truncate">
                Explore available options
              </p>
            </div>
          </Link>

          <Link
            to="/route"
            className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/[0.94] border border-[#E4E9F1] shadow-[0_8px_20px_-14px_rgba(17,19,24,0.16)]"
          >
            <div className="w-8 h-8 rounded-xl bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center shrink-0">
              <Navigation className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-semibold text-[12.5px] text-[#111318] leading-tight truncate">
                Smart Route
              </p>
              <p className="text-[10.5px] text-[#6A7487] leading-tight mt-0.5 truncate">
                Plan charging stops
              </p>
            </div>
          </Link>

          <Link
            to="/host"
            className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/[0.94] border border-[#E4E9F1] shadow-[0_8px_20px_-14px_rgba(17,19,24,0.16)]"
          >
            <div className="w-8 h-8 rounded-xl bg-[#111318] text-white flex items-center justify-center shrink-0">
              <Home className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-semibold text-[12.5px] text-[#111318] leading-tight truncate">
                Become a Charging Partner
              </p>
              <p className="text-[10.5px] text-[#6A7487] leading-tight mt-0.5 truncate">
                Earn from your available space
              </p>
            </div>
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-[11.5px] text-[#555F70]">
          <span className="font-semibold text-[#7A8496] uppercase tracking-[0.12em] text-[10px] mr-1">
            Additional Services
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.82] border border-[#E6EAF1]">
            <Smartphone className="w-3 h-3 text-[#0878FF]" />
            Phone Charging
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.82] border border-[#E6EAF1]">
            <Sparkles className="w-3 h-3 text-[#0878FF]" />
            Restroom Access
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.82] border border-[#E6EAF1]">
            <Coffee className="w-3 h-3 text-[#0878FF]" />
            Comfortable Seating
          </span>
        </div>
      </div>
    </section>
  );
}
