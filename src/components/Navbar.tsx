import { useState, useEffect, useCallback } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAuth } from "./Auth/AuthProvider";
import GoogleLoginModal from "./Auth/GoogleLoginModal";
import UserMenu from "./Auth/UserMenu";
import NotificationBell from "./NotificationBell";
import { toast } from "sonner";
import { requestNotificationPermission } from "@/lib/browserNotifications";
import BookDemoModal from "@/components/landing/BookDemoModal";
import chargePushMark from "@/assets/chargepush-brand-mark.png";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "solutions", label: "Solutions" },
  { id: "partners", label: "Partners" },
  { id: "contact", label: "Contact" },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]["id"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const isHome = location.pathname === "/";

  // Auto-open sign-in modal when deep link arrives with ?signin
  useEffect(() => {
    if (searchParams.get("signin") && !loginModalOpen) {
      setLoginModalOpen(true);
      if (location.pathname === "/") {
        window.history.replaceState(null, "", "/");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.get("signin")]);

  // Subtle transition on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section while scrolling on the landing page
  useEffect(() => {
    if (!isHome) return;

    const sectionElements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Handle cross-route hash navigation (e.g. from /spots clicking "About")
  useEffect(() => {
    if (isHome && location.hash) {
      const targetId = location.hash.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }, [isHome, location.hash]);

  // Close mobile drawer on route change or Escape
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Preserve existing browser notification permission prompt for signed-in users
  useEffect(() => {
    if (!user) return;
    if (!("Notification" in window)) return;

    if (Notification.permission === "default") {
      const toastId = toast("Get notified about your charging status", {
        description: "Enable notifications to receive updates when your charging spot or waitlist is ready.",
        action: {
          label: "Enable",
          onClick: async (e) => {
            e.preventDefault();
            const granted = await requestNotificationPermission();
            if (granted) {
              toast.success("Notifications enabled!", { id: toastId });
            } else {
              toast.error("Permission denied", { id: toastId });
            }
          },
        },
        duration: Infinity,
      });
    }
  }, [user]);

  const handleNavClick = useCallback(
    (sectionId: SectionId) => {
      setMobileOpen(false);
      if (isHome) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          setActiveSection(sectionId);
        }
      } else {
        if (sectionId === "home") {
          navigate("/");
        } else {
          navigate(`/#${sectionId}`);
        }
      }
    },
    [isHome, navigate]
  );

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#111318] focus:shadow-xl focus:ring-2 focus:ring-[#0878FF]"
      >
        Skip to main content
      </a>

      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled || !isHome
            ? "bg-[#FAFAFC]/[0.96] backdrop-blur-xl py-2.5 border-b border-[#111318]/[0.08] shadow-[0_6px_30px_-14px_rgba(17,19,24,0.14)]"
            : "bg-transparent py-3.5 lg:py-4 border-b border-transparent"
        )}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-2 lg:gap-4">
          {/* Left: Actual ChargePush logo mark & brand name */}
          <Link
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                handleNavClick("home");
              }
            }}
            className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 group flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] focus-visible:ring-offset-4 rounded-lg"
            aria-label="ChargePush Home"
          >
            <img
              src={chargePushMark}
              alt="ChargePush logo"
              width={36}
              height={36}
              className="w-8 h-8 lg:w-9 lg:h-9 rounded-[10px] object-contain shadow-[0_6px_18px_-6px_rgba(8,120,255,0.55)] transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <span className="font-display font-extrabold text-[15px] sm:text-[16px] lg:text-[19px] tracking-[0.04em] text-[#111318] uppercase">
              ChargePush
            </span>
          </Link>

          {/* Center: Clean editorial navigation links */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative px-2.5 lg:px-4 py-2 text-[13px] lg:text-[14px] font-medium transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] whitespace-nowrap",
                    isActive
                      ? "text-[#111318] font-semibold"
                      : "text-[#4D5666] hover:text-[#111318]"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="cp-nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-2.5 right-2.5 lg:left-4 lg:right-4 bottom-0.5 h-[2px] rounded-full bg-[#0878FF]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Book a Demo + optional signed-in user controls */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 flex-shrink-0">
            {user && (
              <div className="flex items-center gap-1.5 mr-1">
                <NotificationBell />
                <UserMenu />
              </div>
            )}

            <button
              type="button"
              onClick={() => setDemoModalOpen(true)}
              className="group inline-flex items-center gap-1.5 lg:gap-2 px-4 lg:px-6 py-2 lg:py-2.5 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.98] text-white text-[13px] lg:text-[14px] font-semibold shadow-[0_10px_24px_-8px_rgba(8,120,255,0.55)] hover:shadow-[0_14px_28px_-8px_rgba(8,120,255,0.65)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              Book a Demo
              <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-full bg-white/90 border border-[#E2E6ED] text-[#111318] flex items-center justify-center shadow-sm hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden absolute top-full left-0 right-0 bg-[#FAFAFC] border-b border-[#E2E6ED] shadow-[0_24px_48px_-16px_rgba(17,19,24,0.22)]"
            >
              <nav aria-label="Mobile Navigation" className="px-5 py-5 flex flex-col gap-1">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = isHome && activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.2 }}
                      onClick={() => handleNavClick(item.id)}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-xl text-[15px] font-medium transition-colors flex items-center justify-between",
                        isActive
                          ? "bg-[#0878FF]/[0.08] text-[#0878FF] font-semibold"
                          : "text-[#2A303C] hover:bg-[#EEF0F4]"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#0878FF]" />}
                    </motion.button>
                  );
                })}

                <div className="mt-3 pt-4 border-t border-[#E2E6ED] flex flex-col gap-2.5">
                  {user && (
                    <div className="flex items-center justify-between px-2 pb-1">
                      <NotificationBell />
                      <UserMenu />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setDemoModalOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#0878FF] text-white text-[15px] font-semibold shadow-[0_10px_24px_-8px_rgba(8,120,255,0.5)] hover:bg-[#0666DC] transition-colors"
                  >
                    Book a Demo
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {!user && (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Link
                        to="/spots"
                        onClick={() => setMobileOpen(false)}
                        className="text-center py-2.5 px-3 rounded-full bg-[#EEF0F4] text-[#111318] text-xs font-semibold hover:bg-[#E2E6ED] transition-colors"
                      >
                        Explore Chargers
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          setLoginModalOpen(true);
                        }}
                        className="text-center py-2.5 px-3 rounded-full border border-[#DCE1E9] bg-white text-[#111318] text-xs font-semibold hover:bg-[#F5F7FA] transition-colors"
                      >
                        Sign In
                      </button>
                    </div>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <BookDemoModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
      <GoogleLoginModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
    </>
  );
}

export { CitySelector } from "./CitySelector";
