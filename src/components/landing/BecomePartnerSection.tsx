import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import partnerEditorial from "@/assets/landing/partner-editorial.webp";

interface BecomePartnerSectionProps {
  onOpenDemo: () => void;
}

const BENEFITS = [
  "List suitable charging facilities on your own schedule",
  "Optionally offer amenities like seating, restrooms, or phone charging",
  "Reach EV riders moving through your neighborhood",
];

export default function BecomePartnerSection({ onOpenDemo }: BecomePartnerSectionProps) {
  return (
    <section
      id="partners"
      className="scroll-mt-20 py-20 sm:py-28 lg:py-32 bg-[#EEF0F4] border-t border-[#E0E5EC]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="rounded-[32px] bg-[#111318] overflow-hidden border border-[#232732] shadow-[0_36px_80px_-28px_rgba(17,19,24,0.45)]">
          <div className="grid lg:grid-cols-12 items-center">
            {/* Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 p-8 sm:p-12 lg:p-16 space-y-6 relative"
            >
              {/* Subtle restrained electric blue corner accent */}
              <div
                className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#0878FF]/18 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0878FF]/15 border border-[#0878FF]/35 text-[#42CFFF] text-[11.5px] font-semibold uppercase tracking-[0.14em]">
                  Become a Charging Partner
                </div>

                <h2 className="font-display font-bold text-[32px] sm:text-[42px] lg:text-[48px] text-white leading-[1.07] tracking-[-0.03em]">
                  Your Space Could Power Someone&apos;s Journey.
                </h2>

                <p className="text-[15.5px] sm:text-[16.5px] text-[#B4BCCB] leading-[1.68] max-w-lg">
                  Individuals, homeowners, and local businesses can list suitable charging facilities and useful services on ChargePush to create an additional income opportunity.
                </p>

                <ul className="space-y-3 pt-1">
                  {BENEFITS.map((text) => (
                    <li key={text} className="flex items-start gap-3 text-[14px] sm:text-[14.5px] text-[#DFE4EE]">
                      <CheckCircle2 className="w-4 h-4 text-[#0878FF] shrink-0 mt-0.5" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-3">
                  <Link
                    to="/host"
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.98] text-white font-semibold text-[15px] shadow-[0_14px_32px_-8px_rgba(8,120,255,0.6)] transition-all"
                  >
                    Become a Partner
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/18 bg-white/5 hover:bg-white/10 text-white text-[14.5px] font-medium transition-colors"
                  >
                    Book a Demo
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Editorial Photography Column */}
            <motion.div
              initial={{ opacity: 0, scale: 1.03 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative h-full min-h-[320px] lg:min-h-[540px]"
            >
              <img
                src={partnerEditorial}
                alt="Local business host standing beside a clean covered EV charging bay"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111318]/45 via-transparent to-transparent hidden lg:block"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318]/45 via-transparent to-transparent lg:hidden"
                aria-hidden="true"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
