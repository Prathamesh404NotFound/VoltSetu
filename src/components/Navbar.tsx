import { useState, useEffect, lazy, Suspense } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Menu, X, ArrowRight, ChevronDown, LogIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAuth } from "./Auth/AuthProvider";
import UserMenu from "./Auth/UserMenu";
import NotificationBell from "./NotificationBell";
import { toast } from "sonner";
import { requestNotificationPermission } from "@/lib/browserNotifications";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import chargePushMark from "@/assets/chargepush-brand-mark.png";

// Lazy-load modals so they don't bloat initial page load when closed
const GoogleLoginModal = lazy(() => import("./Auth/GoogleLoginModal"));
const BookDemoModal = lazy(() => import("@/components/landing/BookDemoModal"));

// Core ChargePush services (matching existing routes in App.tsx)
const SERVICE_LINKS = [
  { to: "/spots", label: "Find Chargers" },
  { to: "/route", label: "Route Planner" },
  { to: "/host", label: "Become a Partner" },
  { to: "/rescue", label: "Rescue" },
] as const;

const MORE_LINKS = [
  { to: "/how-it-works", label: "How It Works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about-contact", label: "About & Contact" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const location = useLocation();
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

  const isMoreActive = MORE_LINKS.some((link) => location.pathname === link.to);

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
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-2 lg:gap-4">
          {/* Left: Actual ChargePush logo mark & brand name */}
          <Link
            to="/"
            className="flex items-center gap-2 lg:gap-2.5 group flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] focus-visible:ring-offset-4 rounded-lg"
            aria-label="ChargePush Home"
          >
            <img
              src={chargePushMark}
              alt="ChargePush logo"
              width={36}
              height={36}
              decoding="sync"
              className="w-8 h-8 lg:w-9 lg:h-9 rounded-[10px] object-contain shadow-[0_6px_18px_-6px_rgba(8,120,255,0.55)] transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <span className="font-display font-extrabold text-[15px] lg:text-[18px] tracking-[0.04em] text-[#111318] uppercase whitespace-nowrap">
              ChargePush
            </span>
          </Link>

          {/* Center: Service-focused navigation links */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
          >
            {SERVICE_LINKS.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative px-3 xl:px-3.5 py-2 text-[13.5px] xl:text-[14px] font-medium transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] whitespace-nowrap",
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
                      className="absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-[#0878FF]"
                    />
                  )}
                </Link>
              );
            })}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="More ChargePush pages"
                  className={cn(
                    "relative inline-flex items-center gap-1 px-3 xl:px-3.5 py-2 text-[13.5px] xl:text-[14px] font-medium transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] whitespace-nowrap",
                    isMoreActive
                      ? "text-[#111318] font-semibold"
                      : "text-[#4D5666] hover:text-[#111318]"
                  )}
                >
                  More
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  {isMoreActive && (
                    <span className="absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-[#0878FF]" />
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-48 rounded-2xl p-1.5 shadow-[0_20px_48px_-14px_rgba(17,19,24,0.2)] border border-[#E2E6ED] bg-[#FAFAFC]"
              >
                {MORE_LINKS.map((link) => (
                  <DropdownMenuItem key={link.to} asChild className="rounded-xl cursor-pointer">
                    <Link
                      to={link.to}
                      className={cn(
                        "w-full font-medium text-[13.5px] px-3 py-2 transition-colors",
                        location.pathname === link.to
                          ? "text-[#0878FF] font-semibold bg-[#0878FF]/[0.08]"
                          : "text-[#111318] hover:bg-[#EEF0F4]"
                      )}
                    >
                      {link.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Right: Log In + Book a Demo (or User Menu when authenticated) */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 flex-shrink-0">
            {user ? (
              <div className="flex items-center gap-1.5 mr-1">
                <NotificationBell />
                <UserMenu />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setLoginModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D4DBE6] bg-white hover:bg-[#EEF0F4] text-[#111318] text-[13.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5 text-[#0878FF]" />
                Log In
              </button>
            )}

            <button
              type="button"
              onClick={() => setDemoModalOpen(true)}
              className="group inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.98] text-white text-[13.5px] font-semibold shadow-[0_10px_24px_-8px_rgba(8,120,255,0.55)] hover:shadow-[0_14px_28px_-8px_rgba(8,120,255,0.65)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              Book a Demo
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile / Tablet compact controls */}
          <div className="flex lg:hidden items-center gap-2">
            {!user && (
              <button
                type="button"
                onClick={() => setLoginModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#D4DBE6] bg-white text-[#111318] text-[12.5px] font-semibold hover:bg-[#EEF0F4] transition-colors whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5 text-[#0878FF]" />
                Log In
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="w-10 h-10 rounded-full bg-white border border-[#E2E6ED] text-[#111318] flex items-center justify-center shadow-sm hover:bg-[#EEF0F4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Animated Mobile / Tablet Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden absolute top-full left-0 right-0 bg-[#FAFAFC] border-b border-[#E2E6ED] shadow-[0_24px_48px_-16px_rgba(17,19,24,0.22)]"
            >
              <nav aria-label="Mobile Navigation" className="px-5 py-5 flex flex-col gap-1">
                <p className="px-4 pb-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#7A8496]">
                  Services
                </p>
                {SERVICE_LINKS.map((item, idx) => {
                  const isActive = location.pathname === item.to;
                  return (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03, duration: 0.18 }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "w-full px-4 py-2.5 rounded-xl text-[15px] font-medium transition-colors flex items-center justify-between",
                          isActive
                            ? "bg-[#0878FF]/[0.08] text-[#0878FF] font-semibold"
                            : "text-[#2A303C] hover:bg-[#EEF0F4]"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#0878FF]" />}
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="my-2 border-t border-[#E6EAF0]" />

                {MORE_LINKS.map((item) => {
                  const isActive = location.pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "w-full px-4 py-2.5 rounded-xl text-[14.5px] font-medium transition-colors",
                        isActive
                          ? "bg-[#0878FF]/[0.08] text-[#0878FF] font-semibold"
                          : "text-[#4D5666] hover:bg-[#EEF0F4] hover:text-[#111318]"
                      )}
                    >
                      {item.label}
                    </Link>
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
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0878FF] text-white text-[15px] font-semibold shadow-[0_10px_24px_-8px_rgba(8,120,255,0.5)] hover:bg-[#0666DC] transition-colors"
                  >
                    Book a Demo
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {!user && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        setLoginModalOpen(true);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#D4DBE6] bg-white text-[#111318] text-[14.5px] font-semibold hover:bg-[#EEF0F4] transition-colors"
                    >
                      <LogIn className="w-4 h-4 text-[#0878FF]" />
                      Log In with Google
                    </button>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {demoModalOpen && (
        <Suspense fallback={null}>
          <BookDemoModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
        </Suspense>
      )}
      {loginModalOpen && (
        <Suspense fallback={null}>
          <GoogleLoginModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
        </Suspense>
      )}
    </>
  );
}

export { CitySelector } from "./CitySelector";
