"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/site";
import { SocialBrandIcon } from "./SocialIcons";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed right-3.5 sm:right-5 bottom-[82px] md:bottom-5 z-[960] flex flex-col items-center gap-2.5 sm:gap-3"
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to Top"
        className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-900 border border-slate-200 shadow-lg transition-all duration-300 hover:bg-navy-900 hover:text-gold-300 hover:-translate-y-0.5 ${
          showTop
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 translate-y-3 invisible pointer-events-none"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      <a
        href={`tel:${BUSINESS.phone}`}
        aria-label={`Call ${BUSINESS.name}`}
        className="group relative flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-navy-btn text-white border-2 border-gold-400 shadow-[0_10px_26px_rgba(9,18,36,0.32)] transition-transform duration-300 hover:scale-110"
      >
        <Phone className="h-5 w-5" />
        <span className="pointer-events-none absolute right-[calc(100%+12px)] hidden sm:block whitespace-nowrap rounded-lg bg-navy-900 px-3 py-1.5 font-display text-xs font-semibold text-white shadow-xl opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
          Call {BUSINESS.phoneDisplay}
        </span>
      </a>

      <a
        href={buildWhatsAppUrl(
          "Hello Star Pest Management! I would like to enquire about pest control services in Vijayawada."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative animate-fab-pulse flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-whatsapp-btn text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] transition-transform duration-300 hover:scale-110"
      >
        <SocialBrandIcon id="whatsapp" className="h-6 w-6 sm:h-7 sm:w-7" />
        <span className="pointer-events-none absolute right-[calc(100%+12px)] hidden sm:block whitespace-nowrap rounded-lg bg-navy-900 px-3 py-1.5 font-display text-xs font-semibold text-white shadow-xl opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
          WhatsApp Us Now
        </span>
      </a>
    </div>
  );
}
