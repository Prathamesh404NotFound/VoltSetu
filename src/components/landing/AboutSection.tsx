import { ArrowRight, Compass, Users, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import HeroFeatureStrip from "@/components/landing/HeroFeatureStrip";
import aboutEditorial from "@/assets/landing/about-editorial.webp";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-14 lg:min-h-[100svh] flex flex-col bg-[#FAFAFC]"
    >
      <HeroFeatureStrip />

      <div className="flex-1 flex items-center py-12 sm:py-14 lg:py-8">
        <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Copy Side */}
            <motion.div
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-4 sm:space-y-5"
            >
              <div className="flex items-center gap-3">
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0878FF]">
                  About ChargePush
                </span>
                <span className="w-10 h-px bg-[#0878FF]/45" aria-hidden="true" />
              </div>

              <h2 className="font-display font-bold text-[28px] sm:text-[36px] lg:text-[40px] xl:text-[44px] text-[#111318] leading-[1.08] tracking-[-0.03em]">
                More Than Charging.{" "}
                <span className="text-[#0878FF]">A Better Way</span> to Keep Moving.
              </h2>

              <p className="text-[14.5px] sm:text-[15.5px] text-[#4C5566] leading-[1.6]">
                ChargePush connects EV riders with accessible charging opportunities across neighborhoods, roads, and everyday stops — while helping local people and businesses turn available charging facilities and useful amenities into an extra income opportunity.
              </p>

              <div className="pt-1 space-y-2.5 border-t border-[#E6EAF0]">
                <div className="flex items-center gap-3 pt-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <p className="text-[13.5px] text-[#3A4150]">
                    <span className="font-semibold text-[#111318]">Built for Real Journeys</span> — dedicated stations &amp; verified local options.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <p className="text-[13.5px] text-[#3A4150]">
                    <span className="font-semibold text-[#111318]">Powered by Local Partners</span> — homes, shops, and cafes sharing space.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <p className="text-[13.5px] text-[#3A4150]">
                    <span className="font-semibold text-[#111318]">Clear &amp; Transparent</span> — charging access separated from amenities.
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  to="/spots"
                  className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#111318] hover:text-[#0878FF] border-b border-[#111318]/30 hover:border-[#0878FF] pb-0.5 transition-colors"
                >
                  Explore Charging Options
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>

            {/* Editorial Visual Side */}
            <motion.div
              initial={{ opacity: 1, y: 18, scale: 0.99 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 relative"
            >
              <div className="relative rounded-[24px] overflow-hidden border border-[#E2E6ED] bg-[#EEF0F4] shadow-[0_24px_56px_-22px_rgba(17,19,24,0.2)]">
                <img
                  src={aboutEditorial}
                  alt="EV rider accessing clean home charging with ChargePush"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/10] max-h-[420px] xl:max-h-[490px] object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318]/40 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-auto max-w-xs rounded-2xl bg-[#FAFAFC]/[0.96] border border-white/80 p-3.5 sm:p-4 shadow-lg">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0878FF]">
                    Connected Mobility
                  </p>
                  <p className="font-display font-semibold text-[14px] text-[#111318] mt-0.5 leading-snug">
                    Bringing accessible charging closer to everyday stops.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
