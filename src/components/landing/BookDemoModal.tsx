import { useState, useEffect } from "react";
import { X, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { database } from "@/lib/firebase-services";
import { ref, push, set as firebaseSet, serverTimestamp } from "firebase/database";
import { toast } from "sonner";

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultRole?: "Rider" | "Charging Partner" | "Business / Fleet";
}

export default function BookDemoModal({
  isOpen,
  onClose,
  defaultRole = "Charging Partner",
}: BookDemoModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [role, setRole] = useState<"Rider" | "Charging Partner" | "Business / Fleet">(defaultRole);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setRole(defaultRole);
  }, [defaultRole, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !city.trim()) {
      toast.error("Please fill in your name, email, and city.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const contactsRef = ref(database, "contacts");
      const newContactRef = push(contactsRef);
      await firebaseSet(newContactRef, {
        fullName: name.trim(),
        email: email.trim(),
        area: city.trim(),
        role,
        message: notes.trim() || `Demo request (${role})`,
        status: "pending",
        submittedAt: serverTimestamp(),
        source: "landing_book_demo_modal",
      });
      setSubmitted(true);
      toast.success("Demo request received. Our team will reach out soon.");
    } catch {
      toast.error("Could not submit right now. You can also email hello@chargepush.com.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setCity("");
    setNotes("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-demo-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleResetAndClose}
            className="absolute inset-0 bg-[#111318]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg rounded-3xl bg-[#FAFAFC] border border-[#E2E6ED] shadow-[0_32px_80px_-20px_rgba(17,19,24,0.28)] overflow-hidden"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#EEF0F4] text-[#3A4150] hover:bg-[#E2E6ED] hover:text-[#111318] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878FF]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-7 sm:p-9">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0878FF]/10 text-[#0878FF] flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 id="book-demo-title" className="font-display font-bold text-2xl text-[#111318] tracking-tight mb-2">
                    Request Received
                  </h3>
                  <p className="text-sm text-[#4A5363] max-w-xs mx-auto leading-relaxed mb-7">
                    Thanks for connecting with ChargePush. Our team will follow up at{" "}
                    <span className="font-semibold text-[#111318]">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#0878FF] text-white text-sm font-semibold hover:bg-[#0666DC] transition-colors"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div className="pr-10 mb-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0878FF] mb-2">
                      ChargePush Demo
                    </p>
                    <h3 id="book-demo-title" className="font-display font-bold text-2xl sm:text-[26px] text-[#111318] tracking-tight leading-tight">
                      See how ChargePush fits your journey or space.
                    </h3>
                    <p className="text-sm text-[#545E70] mt-2 leading-relaxed">
                      Tell us briefly about yourself and we will coordinate a walkthrough.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <span className="block text-xs font-semibold text-[#3A4150] mb-2">
                        I am interested as a
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(["Rider", "Charging Partner", "Business / Fleet"] as const).map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setRole(option)}
                            className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                              role === option
                                ? "bg-[#0878FF] text-white border-[#0878FF] shadow-sm"
                                : "bg-white text-[#3A4150] border-[#DCE1E9] hover:border-[#B6D6FF]"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="demo-name" className="block text-xs font-semibold text-[#3A4150] mb-1.5">
                          Full Name
                        </label>
                        <input
                          id="demo-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCE1E9] text-sm text-[#111318] placeholder:text-[#96A0B2] focus:outline-none focus:ring-2 focus:ring-[#0878FF]/30 focus:border-[#0878FF] transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="demo-city" className="block text-xs font-semibold text-[#3A4150] mb-1.5">
                          City
                        </label>
                        <input
                          id="demo-city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Pune, Kolhapur"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCE1E9] text-sm text-[#111318] placeholder:text-[#96A0B2] focus:outline-none focus:ring-2 focus:ring-[#0878FF]/30 focus:border-[#0878FF] transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="demo-email" className="block text-xs font-semibold text-[#3A4150] mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCE1E9] text-sm text-[#111318] placeholder:text-[#96A0B2] focus:outline-none focus:ring-2 focus:ring-[#0878FF]/30 focus:border-[#0878FF] transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="demo-notes" className="block text-xs font-semibold text-[#3A4150] mb-1.5">
                        Notes <span className="text-[#8A94A6] font-normal">(optional)</span>
                      </label>
                      <textarea
                        id="demo-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share your charging space, location, or questions..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCE1E9] text-sm text-[#111318] placeholder:text-[#96A0B2] focus:outline-none focus:ring-2 focus:ring-[#0878FF]/30 focus:border-[#0878FF] transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full mt-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0878FF] hover:bg-[#0666DC] active:scale-[0.99] text-white font-semibold text-sm shadow-[0_12px_28px_-8px_rgba(8,120,255,0.5)] transition-all disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Request Demo
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
