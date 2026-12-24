import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, MapPin } from "lucide-react";
import SEO from "@/components/SEO";
import chargePushWatermark from "@/assets/landing/chargepush-watermark.png";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: Non-existent route accessed:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-[72vh] flex-col items-center justify-center text-center px-5 py-20 overflow-hidden">
      <SEO
        title="404 — Page Not Found | ChargePush"
        description="The page you are looking for does not exist on ChargePush."
        noindex={true}
      />
      <img
        src={chargePushWatermark}
        alt=""
        width={689}
        height={471}
        aria-hidden="true"
        className="pointer-events-none select-none absolute w-[360px] opacity-[0.06]"
      />
      <p className="relative z-10 text-[12px] font-bold uppercase tracking-[0.18em] text-[#0878FF] mb-3">
        Error 404
      </p>
      <h1 className="relative z-10 font-display font-bold text-[34px] sm:text-[48px] text-[#111318] tracking-[-0.03em] leading-[1.06] mb-4 max-w-xl">
        Looks like you took a wrong turn.
      </h1>
      <p className="relative z-10 text-[15.5px] sm:text-[17px] text-[#555F70] max-w-md mb-8 leading-relaxed">
        Let&apos;s get you back on the road. Find nearby charging access or return to the homepage.
      </p>
      <div className="relative z-10 flex flex-wrap gap-3.5 justify-center">
        <Link
          to="/spots"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0878FF] hover:bg-[#0666DC] text-white font-semibold text-[14.5px] shadow-[0_12px_28px_-10px_rgba(8,120,255,0.58)] transition-all"
        >
          <MapPin className="w-4 h-4" /> Find Chargers
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EEF0F4] hover:bg-[#E2E6EE] text-[#111318] font-semibold text-[14.5px] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
