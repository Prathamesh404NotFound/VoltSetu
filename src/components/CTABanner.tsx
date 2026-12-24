import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import chargePushWatermark from "@/assets/landing/chargepush-watermark.png";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  variant?: "default" | "dark";
}

export default function CTABanner({
  title = "Ready to Keep Moving?",
  subtitle = "Discover nearby EV charging access or turn your available space into additional income.",
  variant = "dark",
}: CTABannerProps) {
  const isDark = variant === "dark";

  return (
    <section className="py-16 sm:py-20 bg-[#FAFAFC]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div
          className={`relative rounded-[28px] px-7 py-12 sm:px-12 sm:py-16 text-center overflow-hidden border ${
            isDark
              ? "bg-[#111318] border-[#232732] shadow-[0_32px_72px_-26px_rgba(17,19,24,0.42)]"
              : "bg-[#EEF0F4] border-[#DDE2EA]"
          }`}
        >
          <img
            src={chargePushWatermark}
            alt=""
            width={689}
            height={471}
            aria-hidden="true"
            decoding="async"
            className={`pointer-events-none select-none absolute -right-20 top-1/2 -translate-y-1/2 w-[300px] sm:w-[400px] ${
              isDark ? "opacity-[0.07]" : "opacity-[0.08]"
            }`}
          />
          {isDark && (
            <div
              className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#0878FF]/18 blur-3xl"
              aria-hidden="true"
            />
          )}

          <p className="relative z-10 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#0878FF] mb-3">
            Charge. Push. Go.
          </p>
          <h2
            className={`relative z-10 font-display font-bold text-[30px] sm:text-[42px] lg:text-[48px] tracking-[-0.03em] leading-[1.06] mb-4 max-w-2xl mx-auto ${
              isDark ? "text-white" : "text-[#111318]"
            }`}
          >
            {title}
          </h2>
          <p
            className={`relative z-10 max-w-xl mx-auto mb-8 text-[15px] sm:text-[16.5px] leading-relaxed ${
              isDark ? "text-[#B4BCCB]" : "text-[#4C5566]"
            }`}
          >
            {subtitle}
          </p>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/spots"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.98] text-white font-semibold text-[14.5px] shadow-[0_14px_32px_-10px_rgba(8,120,255,0.58)] transition-all"
            >
              Find Chargers
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/host"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14.5px] transition-colors border ${
                isDark
                  ? "bg-white/5 text-white border-white/18 hover:bg-white/10"
                  : "bg-white text-[#111318] border-[#D4DBE6] hover:bg-[#F5F7FA]"
              }`}
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
