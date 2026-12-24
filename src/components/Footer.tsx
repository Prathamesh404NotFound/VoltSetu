import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, ArrowUpRight } from "lucide-react";
import chargePushMark from "@/assets/chargepush-brand-mark.png";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const scrollToSection = (id: string) => {
    if (isHome) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    navigate(id === "home" ? "/" : `/#${id}`);
  };

  return (
    <footer className="bg-[#EEF0F4] text-[#111318] border-t border-[#DDE2EA]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-10">
        {/* Top Row: Editorial columns */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 lg:gap-12 pb-12">
          {/* Brand Summary */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] rounded-lg">
              <img
                src={chargePushMark}
                alt="ChargePush logo"
                width={34}
                height={34}
                className="w-8 h-8 rounded-[9px] object-contain shadow-[0_6px_16px_-6px_rgba(8,120,255,0.5)] transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <span className="font-display font-extrabold text-[18px] tracking-[0.04em] text-[#111318] uppercase">
                ChargePush
              </span>
            </Link>
            <p className="text-[14px] text-[#535D6E] leading-relaxed max-w-xs">
              Connecting EV riders with accessible charging opportunities while helping local people and businesses turn space and amenities into additional income.
            </p>
            <a
              href="mailto:hello@chargepush.com"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#111318] hover:text-[#0878FF] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#0878FF]" />
              hello@chargepush.com
            </a>
          </div>

          {/* Navigation */}
          <div className="col-span-1 md:col-span-2 space-y-3.5">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7588]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#3A4150]">
              <li>
                <button type="button" onClick={() => scrollToSection("home")} className="hover:text-[#0878FF] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection("about")} className="hover:text-[#0878FF] transition-colors">
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection("solutions")} className="hover:text-[#0878FF] transition-colors">
                  Solutions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection("partners")} className="hover:text-[#0878FF] transition-colors">
                  Partners
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection("contact")} className="hover:text-[#0878FF] transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div className="col-span-1 md:col-span-3 space-y-3.5">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7588]">
              Platform
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#3A4150]">
              <li>
                <Link to="/spots" className="inline-flex items-center gap-1 hover:text-[#0878FF] transition-colors">
                  Find Charging Spots
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                </Link>
              </li>
              <li>
                <Link to="/route" className="hover:text-[#0878FF] transition-colors">
                  Route Planning
                </Link>
              </li>
              <li>
                <Link to="/host" className="hover:text-[#0878FF] transition-colors">
                  Become a Charging Partner
                </Link>
              </li>
              <li>
                <Link to="/rescue" className="hover:text-[#0878FF] transition-colors">
                  Emergency Rescue
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#0878FF] transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="col-span-2 md:col-span-3 space-y-3.5">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7588]">
              Support &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#3A4150]">
              <li>
                <Link to="/about-contact" className="hover:text-[#0878FF] transition-colors">
                  Contact &amp; Inquiries
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-[#0878FF] transition-colors">
                  Help &amp; Safety
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#0878FF] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#0878FF] transition-colors">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom signature bar matching the reference image */}
        <div className="pt-7 border-t border-[#D6DCE5] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={chargePushMark}
              alt="ChargePush"
              width={26}
              height={26}
              className="w-6 h-6 rounded-[7px] object-contain"
            />
            <span className="font-display font-extrabold text-[14px] tracking-[0.04em] text-[#111318] uppercase">
              ChargePush
            </span>
            <span className="text-[#C5CCD8]">|</span>
            <span className="text-[12.5px] text-[#636D80]">
              © {new Date().getFullYear()} ChargePush
            </span>
          </div>

          <div className="hidden lg:block flex-1 mx-8 h-px bg-[#C9D0DC]" aria-hidden="true" />

          <p className="font-display font-semibold text-[15px] tracking-tight text-[#111318]">
            Charge. Push. <span className="text-[#0878FF] font-bold">Go.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
