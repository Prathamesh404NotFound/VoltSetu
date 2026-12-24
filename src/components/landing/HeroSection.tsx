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
import InfiniteCardTrack from "@/components/landing/InfiniteCardTrack";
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

  const bikeX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const bikeY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const markX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const markY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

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
      className="relative cp-hero-canvas overflow-x-clip flex flex-col justify-between pt-[72px] sm:pt-[80px] lg:pt-[76px] lg:h-[100svh] lg:min-h-[620px] lg:max-h-[1080px]"
    >
      {/* Layer 1: Oversized pale translucent ChargePush geometric watermark */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: markX, y: markY }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-[-10%] sm:right-[-5%] lg:right-[-2%] top-12 lg:top-8 w-[280px] sm:w-[420px] lg:w-[600px] xl:w-[700px] z-[1] opacity-[0.08] sm:opacity-[0.14] lg:opacity-[0.16]"
      >
        <img
          src={chargePushWatermark}
          alt=""
          className="w-full h-auto object-contain"
        />
      </motion.div>

      {/* Upper Editorial Band: Minimal massive headline + CTAs + Floating Nearby card */}
      <div className="relative z-20 shrink-0 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-1 sm:pt-3 lg:pt-2">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-8">
          <div className="space-y-3 sm:space-y-3.5">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="font-display font-semibold text-[13px] sm:text-[14px] tracking-[0.01em] text-[#2A313E]">
                EV Mobility. Made Smarter.
              </span>
              <span className="w-12 h-px bg-[#9AA5B8]/65" aria-hidden="true" />
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-[44px] sm:text-[62px] md:text-[72px] lg:text-[clamp(3.6rem,6vw,5.75rem)] text-[#111318] leading-[0.98] tracking-[-0.04em]"
            >
              Charge. Push.{" "}
              <span className="text-[#0878FF]">Go.</span>
            </motion.h1>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 sm:gap-5 pt-1"
            >
              <Link
                to="/spots"
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.98] text-white font-semibold text-[14.5px] shadow-[0_12px_28px_-8px_rgba(8,120,255,0.62)] hover:shadow-[0_16px_34px_-8px_rgba(8,120,255,0.72)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] focus-visible:ring-offset-2"
              >
                Get Started
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={handleKnowMore}
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#111318] hover:text-[#0878FF] border-b-[1.5px] border-[#111318]/45 hover:border-[#0878FF] pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] focus-visible:ring-offset-4 rounded-sm"
              >
                Know More
              </button>
            </motion.div>
          </div>

          {/* Desktop Floating Interactive Card: Nearby Charging */}
          <div className="hidden lg:flex shrink-0 pr-1">
            <Link
              to="/spots"
              className="group cp-float-slow inline-flex items-center gap-3.5 px-5 py-3.5 rounded-[18px] bg-white/[0.97] hover:bg-white border border-white shadow-[0_20px_46px_-16px_rgba(17,19,24,0.22),0_4px_12px_-4px_rgba(8,120,255,0.10)] hover:shadow-[0_24px_54px_-16px_rgba(8,120,255,0.28)] transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0878FF]/10 group-hover:bg-[#0878FF] text-[#0878FF] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <div className="min-w-0 pr-1">
                <p className="font-display font-bold text-[14px] text-[#111318] leading-tight">
                  Find Nearby Charging
                </p>
                <p className="text-[12px] text-[#606A7C] leading-tight mt-0.5">
                  Explore available options
                </p>
              </div>
              <MapPin className="w-4 h-4 text-[#0878FF] shrink-0 transition-transform duration-200 group-hover:scale-110" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main 3D Layered Showcase Stage — flex-1 fills the screen so the BIG bike sits proudly inside the frame! */}
      <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] lg:min-h-0 w-full flex flex-col justify-end mt-4 sm:mt-6 lg:mt-0">
        {/* Layer 2: Continuous RIGHT -> LEFT infinite background card track */}
        <div className="relative z-10 w-full pb-8 sm:pb-10 lg:pb-10">
          <InfiniteCardTrack />
        </div>

        {/* Electric-blue horizon light beam + reflective studio floor layer */}
        <div
          className="pointer-events-none relative z-[12] -mt-12 sm:-mt-14 lg:-mt-16 h-12 sm:h-16 lg:h-16 w-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#DFE5EE]/0 via-[#CFD6E2]/58 to-[#C6CFDD]/78" />
          <div className="cp-floor-line absolute top-1/2 -translate-y-1/2 left-[-6%] right-[-6%] h-[2px] -rotate-[1.1deg]" />
          <div className="absolute top-1/2 -translate-y-1/2 left-[10%] right-[10%] h-[14px] bg-[#0878FF]/18 blur-xl -rotate-[1.1deg]" />
        </div>

        {/* Layer 3: HEROIC BIG Center Foreground Electric Motorcycle (100% inside the frame!) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: bikeX, y: bikeY }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-2 sm:bottom-3 lg:bottom-2 z-30 flex items-end justify-center px-2 sm:px-6 h-[92%] lg:h-[96%]"
        >
          <div className="relative h-full w-full flex items-end justify-center">
            <div
              className="pointer-events-none absolute bottom-[2%] left-1/2 -translate-x-1/2 w-[min(460px,70%)] h-5 sm:h-7 rounded-[100%] bg-[#111318]/42 blur-xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-[1%] left-1/2 -translate-x-1/2 w-[min(360px,54%)] h-3.5 sm:h-5 rounded-[100%] bg-[#0878FF]/30 blur-lg"
              aria-hidden="true"
            />
            <img
              src={heroMotorcycle}
              alt="Matte graphite electric motorcycle with electric-blue highlights representing ChargePush mobility"
              fetchPriority="high"
              decoding="async"
              className="relative z-10 h-full max-h-[340px] sm:max-h-[380px] lg:max-h-[460px] xl:max-h-[560px] w-auto max-w-[92vw] sm:max-w-[78vw] lg:max-w-[680px] object-contain drop-shadow-[0_18px_28px_rgba(17,19,24,0.25)] select-none"
            />
          </div>
        </motion.div>

        {/* Layer 4: Desktop Flanking Floating Interactive Cards */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 z-40 max-w-[1380px] mx-auto px-8 lg:px-12">
          <Link
            to="/route"
            className="pointer-events-auto cp-float-slow-delayed group absolute left-8 xl:left-12 bottom-7 xl:bottom-9 flex items-center gap-3 px-4 py-3 rounded-[16px] bg-white/[0.98] hover:bg-white border border-white shadow-[0_18px_42px_-14px_rgba(17,19,24,0.26)] hover:shadow-[0_22px_48px_-14px_rgba(8,120,255,0.26)] transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EEF0F4] group-hover:bg-[#0878FF] text-[#0878FF] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <Navigation className="w-4 h-4" />
            </div>
            <div>
              <p className="font-display font-bold text-[13px] text-[#111318] leading-tight">
                Smart Route
              </p>
              <p className="text-[11px] text-[#606A7C] leading-tight mt-0.5">
                Plan charging stops
              </p>
            </div>
          </Link>

          <Link
            to="/host"
            className="pointer-events-auto cp-float-slow-alt group absolute right-8 xl:right-12 bottom-7 xl:bottom-9 flex items-center gap-3 px-4 py-3 rounded-[16px] bg-white/[0.98] hover:bg-white border border-white shadow-[0_18px_42px_-14px_rgba(17,19,24,0.26)] hover:shadow-[0_22px_48px_-14px_rgba(8,120,255,0.26)] transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
          >
            <div className="w-9 h-9 rounded-xl bg-[#111318] group-hover:bg-[#0878FF] text-white flex items-center justify-center shrink-0 transition-colors">
              <Home className="w-4 h-4" />
            </div>
            <div>
              <p className="font-display font-bold text-[13px] text-[#111318] leading-tight">
                Become a Charging Partner
              </p>
              <p className="text-[11px] text-[#606A7C] leading-tight mt-0.5">
                Earn from your available space
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Bottom Additional Services Row + Mobile/Tablet Quick Cards */}
      <div className="relative z-30 shrink-0 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pb-3.5 sm:pb-4 pt-1.5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3 lg:hidden">
          <Link
            to="/spots"
            className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.97] border border-white shadow-[0_12px_28px_-14px_rgba(17,19,24,0.18)]"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0878FF]/10 text-[#0878FF] flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 fill-current" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-[13px] text-[#111318] leading-tight truncate">
                Find Nearby Charging
              </p>
              <p className="text-[11px] text-[#606A7C] leading-tight mt-0.5 truncate">
                Explore available options
              </p>
            </div>
          </Link>

          <Link
            to="/route"
            className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.97] border border-white shadow-[0_12px_28px_-14px_rgba(17,19,24,0.18)]"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center shrink-0">
              <Navigation className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-[13px] text-[#111318] leading-tight truncate">
                Smart Route
              </p>
              <p className="text-[11px] text-[#606A7C] leading-tight mt-0.5 truncate">
                Plan stops along route
              </p>
            </div>
          </Link>

          <Link
            to="/host"
            className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.97] border border-white shadow-[0_12px_28px_-14px_rgba(17,19,24,0.18)]"
          >
            <div className="w-9 h-9 rounded-xl bg-[#111318] text-white flex items-center justify-center shrink-0">
              <Home className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-[13px] text-[#111318] leading-tight truncate">
                Charging Partner
              </p>
              <p className="text-[11px] text-[#606A7C] leading-tight mt-0.5 truncate">
                Earn from your space
              </p>
            </div>
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-[11.5px] sm:text-[12px] text-[#4C5566]">
          <span className="font-semibold text-[#646E80] uppercase tracking-[0.12em] text-[10px] mr-1">
            Additional Services
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.85] border border-white shadow-xs">
            <Smartphone className="w-3.5 h-3.5 text-[#0878FF]" />
            Phone Charging
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.85] border border-white shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0878FF]" />
            Restroom Access
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.85] border border-white shadow-xs">
            <Coffee className="w-3.5 h-3.5 text-[#0878FF]" />
            Comfortable Seating
          </span>
        </div>
      </div>
    </section>
  );
}
