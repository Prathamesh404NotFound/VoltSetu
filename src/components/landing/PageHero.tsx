import { ReactNode } from "react";
import chargePushWatermark from "@/assets/landing/chargepush-watermark.png";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  children?: ReactNode;
  media?: ReactNode;
  compact?: boolean;
}

/**
 * Shared editorial page header matching the ChargePush landing page system:
 * Warm white / soft gray studio canvas, faint brand arrow motif, Space Grotesk
 * bold typography, electric-blue accents, and zero heavy dark/gradient clutter.
 */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  align = "left",
  children,
  media,
  compact = false,
}: PageHeroProps) {
  const isCentered = align === "center" && !media;

  return (
    <section
      className={`relative overflow-hidden cp-hero-canvas border-b border-[#E2E6ED] ${
        compact ? "pt-24 sm:pt-28 pb-10 sm:pb-12" : "pt-24 sm:pt-28 pb-12 sm:pb-16 lg:pb-20"
      }`}
    >
      {/* Subtle ChargePush arrow watermark */}
      <img
        src={chargePushWatermark}
        alt=""
        width={689}
        height={471}
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none select-none absolute -right-16 sm:-right-10 top-1/2 -translate-y-1/2 w-[280px] sm:w-[400px] lg:w-[500px] opacity-[0.06]"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {media ? (
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF]">
                  {eyebrow}
                </span>
                <span className="w-10 h-px bg-[#0878FF]/45" aria-hidden="true" />
              </div>

              <h1 className="font-display font-bold text-[34px] sm:text-[46px] lg:text-[54px] text-[#111318] leading-[1.04] tracking-[-0.035em]">
                {title}
              </h1>

              {subtitle && (
                <p className="text-[15.5px] sm:text-[17px] text-[#4C5566] leading-[1.65] max-w-xl">
                  {subtitle}
                </p>
              )}

              {children && <div className="pt-1">{children}</div>}
            </div>

            <div className="lg:col-span-6">{media}</div>
          </div>
        ) : (
          <div className={isCentered ? "max-w-3xl mx-auto text-center space-y-4" : "max-w-3xl space-y-4"}>
            <div className={`flex items-center gap-3 ${isCentered ? "justify-center" : ""}`}>
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF]">
                {eyebrow}
              </span>
              <span className="w-10 h-px bg-[#0878FF]/45" aria-hidden="true" />
            </div>

            <h1 className="font-display font-bold text-[34px] sm:text-[46px] lg:text-[54px] text-[#111318] leading-[1.04] tracking-[-0.035em]">
              {title}
            </h1>

            {subtitle && (
              <p
                className={`text-[15.5px] sm:text-[17px] text-[#4C5566] leading-[1.65] max-w-2xl ${
                  isCentered ? "mx-auto" : ""
                }`}
              >
                {subtitle}
              </p>
            )}

            {children && <div className="pt-2">{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
