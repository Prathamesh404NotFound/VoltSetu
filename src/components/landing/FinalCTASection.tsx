import { ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import chargePushWatermark from "@/assets/landing/chargepush-watermark.png";

interface FinalCTASectionProps {
  onOpenDemo: () => void;
}

export default function FinalCTASection({ onOpenDemo }: FinalCTASectionProps) {
  return (
    <section
      id="contact"
      className="scroll-mt-14 relative py-16 sm:py-20 lg:py-20 bg-[#FAFAFC] overflow-hidden"
    >
      {/* Subtle electric-blue geometric brand watermark */}
      <img
        src={chargePushWatermark}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-24 top-1/2 -translate-y-1/2 w-[340px] sm:w-[460px] opacity-[0.06]"
      />

      <div className="relative z-10 max-w-[960px] mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 1, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 sm:space-y-5"
        >
          <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#0878FF]">
            Start Moving Smarter
          </p>

          <h2 className="font-display font-bold text-[32px] sm:text-[46px] lg:text-[56px] text-[#111318] leading-[1.04] tracking-[-0.035em]">
            Your Next Journey Starts Here.
          </h2>

          <p className="text-[15.5px] sm:text-[18px] text-[#525B6D] max-w-xl mx-auto leading-relaxed">
            Discover a smarter way to move with ChargePush.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              to="/spots"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.98] text-white font-semibold text-[15px] shadow-[0_14px_32px_-10px_rgba(8,120,255,0.58)] transition-all"
            >
              Get Started
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={onOpenDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#EEF0F4] hover:bg-[#E2E6EE] text-[#111318] font-semibold text-[14.5px] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#0878FF]" />
              Talk to Our Team
            </button>
          </div>

          <p className="pt-4 font-display font-bold text-[17px] sm:text-[19px] tracking-tight text-[#111318]">
            Charge. Push. <span className="text-[#0878FF]">Go.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
