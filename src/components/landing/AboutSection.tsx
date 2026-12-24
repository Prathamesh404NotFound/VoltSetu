import { ArrowRight, Compass, Users, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import aboutEditorial from "@/assets/landing/about-editorial.webp";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-20 sm:py-28 lg:py-32 bg-[#FAFAFC]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Copy Side */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#0878FF]">
                About ChargePush
              </span>
              <span className="w-10 h-px bg-[#0878FF]/45" aria-hidden="true" />
            </div>

            <h2 className="font-display font-bold text-[32px] sm:text-[42px] lg:text-[48px] text-[#111318] leading-[1.08] tracking-[-0.03em]">
              More Than Charging.{" "}
              <span className="text-[#0878FF]">A Better Way</span> to Keep Moving.
            </h2>

            <p className="text-[15.5px] sm:text-[17px] text-[#4C5566] leading-[1.68]">
              ChargePush connects EV riders with accessible charging opportunities across neighborhoods, roads, and everyday stops — so low battery never slows down a ride.
            </p>
            <p className="text-[15px] sm:text-[16px] text-[#5D6678] leading-[1.68]">
              At the same time, it empowers local individuals and businesses to turn available charging facilities and useful rider amenities into an extra income opportunity.
            </p>

            <div className="pt-2 space-y-3.5 border-t border-[#E6EAF0]">
              <div className="flex items-start gap-3.5 pt-3">
                <div className="w-9 h-9 rounded-xl bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-[14.5px] text-[#111318]">Built for Real Journeys</p>
                  <p className="text-[13.5px] text-[#606A7C]">
                    Discover dedicated stations alongside verified local charging options.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-[14.5px] text-[#111318]">Powered by Local Partners</p>
                  <p className="text-[13.5px] text-[#606A7C]">
                    Homes, shops, and cafes share space and useful services with riders.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#EEF0F4] text-[#0878FF] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-[14.5px] text-[#111318]">Clear &amp; Transparent</p>
                  <p className="text-[13.5px] text-[#606A7C]">
                    Charging options and additional amenities are always clearly distinguished.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/spots"
                className="group inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#111318] hover:text-[#0878FF] border-b border-[#111318]/30 hover:border-[#0878FF] pb-1 transition-colors"
              >
                Explore Charging Options
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Editorial Visual Side */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="relative rounded-[28px] overflow-hidden border border-[#E2E6ED] bg-[#EEF0F4] shadow-[0_30px_70px_-24px_rgba(17,19,24,0.22)]">
              <img
                src={aboutEditorial}
                alt="EV rider accessing clean home charging with ChargePush"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318]/40 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-auto max-w-sm rounded-2xl bg-[#FAFAFC]/95 backdrop-blur-md border border-white/80 p-4 sm:p-5 shadow-[0_16px_40px_-12px_rgba(17,19,24,0.25)]">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0878FF]">
                  Connected Mobility
                </p>
                <p className="font-display font-semibold text-[15px] sm:text-[16px] text-[#111318] mt-1 leading-snug">
                  Bringing accessible charging closer to everyday stops.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
