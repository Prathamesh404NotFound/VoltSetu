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

  const bikeX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const bikeY = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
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
      className="relative cp-hero-canvas overflow-hidden flex flex-col justify-between pt-[68px] sm:pt-[74px] lg:h-[100svh] lg:min-h-[600px] lg:max-h-[1080px]"
    >
      {/* Layer 1: Faint oversized ChargePush arrow motif */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: markX, y: markY }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-[-10%] sm:right-[-4%] lg:right-[-1%] top-12 lg:top-8 w-[260px] sm:w-[400px] lg:w-[540px] xl:w-[640px] z-[1] opacity-[0.06] sm:opacity-[0.08] lg:opacity-[0.09]"
      >
        <img
          src={chargePushWatermark}
          alt=""
          width={689}
          height={471}
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </motion.div>

      {/* Subtle electric-blue ambient studio spotlight behind the motorcycle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[14%] -translate-x-1/2 w-[540px] sm:w-[760px] lg:w-[920px] h-[280px] sm:h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(8,120,255,0.11)_0%,rgba(66,207,255,0.05)_42%,transparent_72%)] blur-2xl z-[2]"
      />

      {/* Top Editorial Header Row — COMPLETELY SEPARATE from the moving images & bike below */}
      <div className="relative z-30 shrink-0 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-1.5 sm:pt-2.5 pb-2.5 sm:pb-3 lg:pb-2">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-8">
          <div className="space-y-2.5 sm:space-y-3">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="font-display font-semibold text-[12.5px] sm:text-[13.5px] tracking-[0.01em] text-[#2A313E]">
                EV Mobility. Made Smarter.
              </span>
              <span className="w-12 h-px bg-[#9AA5B8]/60" aria-hidden="true" />
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-[42px] sm:text-[58px] md:text-[66px] lg:text-[clamp(3.3rem,5.4vw,5.4rem)] text-[#111318] leading-[0.98] tracking-[-0.04em]"
            >
              Charge. Push.{" "}
              <span className="text-[#0878FF]">Go.</span>
            </motion.h1>

            {/* Primary & Secondary CTAs cleanly inside the upper row with clear breathing space below */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 sm:gap-5 pt-1"
            >
              <Link
                to="/spots"
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.98] text-white font-semibold text-[14px] sm:text-[14.5px] shadow-[0_12px_28px_-10px_rgba(8,120,255,0.58)] hover:shadow-[0_16px_34px_-10px_rgba(8,120,255,0.68)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] focus-visible:ring-offset-2"
              >
                Get Started
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={handleKnowMore}
                className="inline-flex items-center gap-1.5 px-1 py-1 text-[14px] sm:text-[14.5px] font-semibold text-[#111318] hover:text-[#0878FF] border-b-[1.5px] border-[#111318]/45 hover:border-[#0878FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] focus-visible:ring-offset-4 rounded-sm"
              >
                Know More
              </button>
            </motion.div>
          </div>

          {/* Floating Panel 1: Find Nearby Charging */}
          <div className="hidden lg:flex shrink-0 mb-1">
            <Link
              to="/spots"
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.92] hover:bg-white border border-[#E4E9F1] shadow-[0_10px_28px_-16px_rgba(17,19,24,0.18)] hover:shadow-[0_14px_32px_-16px_rgba(8,120,255,0.24)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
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

      {/* Independent Layered Hero Stage — strictly BELOW header & buttons (zero overlap!) */}
      <div className="relative flex-1 min-h-[260px] sm:min-h-[320px] lg:min-h-0 w-full flex flex-col justify-end overflow-hidden">
        {/* Layer 2: Continuous slow RIGHT -> LEFT moving card background */}
        <div className="relative z-10 w-full my-auto pb-8 sm:pb-10 lg:pb-12">
          <BackgroundImageTrack speed="44s" />
        </div>

        {/* Layer 3: Subtle reflective studio floor + refined electric-blue horizon line */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-14 sm:h-16 w-full overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#ECEFF4]/0 via-[#DDE3EC]/62 to-[#D4DCE8]/85" />
          <div className="cp-floor-line absolute top-1/2 -translate-y-1/2 left-[-6%] right-[-6%] h-[1.5px] opacity-85" />
          <div className="absolute top-1/2 -translate-y-1/2 left-[18%] right-[18%] h-[12px] bg-[#0878FF]/14 blur-xl" />
        </div>

        {/* Layer 4: Foreground Dominant Electric Motorcycle (enlarged main visual, clipped below buttons!) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: bikeX, y: bikeY }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-0 sm:bottom-0.5 z-30 flex items-end justify-center px-2 sm:px-6 h-[100%]"
        >
          <div className="relative h-full w-full flex items-end justify-center">
            <div
              className="pointer-events-none absolute bottom-[2%] left-1/2 -translate-x-1/2 w-[min(560px,78%)] h-6 sm:h-8 rounded-[100%] bg-[#111318]/44 blur-xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-[1.5%] left-1/2 -translate-x-1/2 w-[min(400px,54%)] h-3.5 sm:h-5 rounded-[100%] bg-[#111318]/55 blur-md"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-[1%] left-1/2 -translate-x-1/2 w-[min(460px,62%)] h-4 rounded-[100%] bg-[#0878FF]/24 blur-lg"
              aria-hidden="true"
            />
            <img
              src={heroMotorcycle}
              alt="Matte graphite electric motorcycle with electric-blue highlights representing ChargePush mobility"
              width={776}
              height={610}
              fetchPriority="high"
              decoding="async"
              className="relative z-10 h-full max-h-[395px] sm:max-h-[470px] lg:max-h-[600px] xl:max-h-[700px] w-auto max-w-[96vw] sm:max-w-[88vw] lg:max-w-[920px] xl:max-w-[980px] object-contain origin-bottom drop-shadow-[0_24px_38px_rgba(17,19,24,0.3)] select-none"
            />
          </div>
        </motion.div>

        {/* Layer 5: Quiet, intentional desktop floating panels well clear of bike & headline */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 z-40 max-w-[1380px] mx-auto px-8 lg:px-12">
          <Link
            to="/route"
            className="pointer-events-auto group absolute left-8 xl:left-12 bottom-5 xl:bottom-7 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/[0.94] hover:bg-white border border-[#E4E9F1] shadow-[0_10px_28px_-16px_rgba(17,19,24,0.2)] hover:shadow-[0_14px_32px_-16px_rgba(8,120,255,0.24)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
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
            className="pointer-events-auto group absolute right-8 xl:right-12 bottom-5 xl:bottom-7 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/[0.94] hover:bg-white border border-[#E4E9F1] shadow-[0_10px_28px_-16px_rgba(17,19,24,0.2)] hover:shadow-[0_14px_32px_-16px_rgba(8,120,255,0.24)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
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
      <div className="relative z-30 shrink-0 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-2.5 sm:py-3">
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
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.85] border border-[#E6EAF1]">
            <Smartphone className="w-3 h-3 text-[#0878FF]" />
            Phone Charging
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.85] border border-[#E6EAF1]">
            <Sparkles className="w-3 h-3 text-[#0878FF]" />
            Restroom Access
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.85] border border-[#E6EAF1]">
            <Coffee className="w-3 h-3 text-[#0878FF]" />
            Comfortable Seating
          </span>
        </div>
      </div>
    </section>
  );
}
