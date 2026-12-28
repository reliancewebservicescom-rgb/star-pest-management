"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, ChevronLeft, ChevronRight, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/site";
import { HERO_SLIDES } from "@/data/content";
import { SocialBrandIcon } from "./SocialIcons";

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => clearInterval(timer);
  }, [paused]);

  const goTo = (index: number) => {
    setActive((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Hero Banner"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(active + 1);
        if (e.key === "ArrowLeft") goTo(active - 1);
      }}
      tabIndex={-1}
      className="relative min-h-[580px] sm:min-h-[630px] lg:min-h-[670px] flex items-center bg-navy-950 text-white overflow-hidden outline-none"
    >
      {/* Background Slides with Ken Burns zoom */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {HERO_SLIDES.map((slide, i) => {
          const isCurrent = i === active;
          return (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isCurrent ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className={`object-cover object-[center_22%] sm:object-[72%_20%] ${
                  isCurrent ? "animate-ken-burns" : ""
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Layered Gradient Overlay for crisp legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-navy-950/80 via-transparent to-navy-950/35"
      />

      {/* Decorative rotating crest ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-24 top-1/2 -translate-y-1/2 z-[2] h-[540px] w-[540px] rounded-full border border-dashed border-gold-400/25 animate-spin-slow"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pt-20 sm:pb-28 md:pl-20 lg:pl-16">
        <div className="max-w-2xl animate-page-enter">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 border border-gold-300/40 backdrop-blur-md pl-1.5 pr-4 py-1.5 mb-6 shadow-lg">
            <Image
              src={BUSINESS.logo}
              alt="Star Pest Control Seal"
              width={28}
              height={28}
              className="h-7 w-7 rounded-full object-cover bg-white"
            />
            <span className="font-display text-xs sm:text-[13px] font-semibold tracking-wide text-gold-200">
              Knight Against Pest • Vijayawada
            </span>
          </div>

          <h1 className="font-display text-[2.2rem] sm:text-5xl lg:text-[3.55rem] font-extrabold leading-[1.09] tracking-tight">
            Total Protection For A{" "}
            <span className="gold-underline">Pest-Free</span> Home &amp;
            Business
          </h1>

          <p className="mt-5 text-[15.5px] sm:text-lg text-slate-200/95 leading-relaxed max-w-xl">
            Certified, eco-safe, and odorless pest management across Kanuru,
            Vijayawada &amp; Andhra Pradesh. Backed by trained technicians,
            government-approved formulations, and long-term written warranties.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold-btn btn-shimmer px-6 py-3.5 font-display text-sm sm:text-[15px] font-bold text-navy-950 shadow-[0_12px_30px_rgba(197,168,60,0.36)] hover:-translate-y-0.5 transition-all"
            >
              <ShieldCheck className="h-4.5 w-4.5" />
              Book Free Inspection
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hello Star Pest Management! Please share details for pest control service in Vijayawada."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp-btn px-6 py-3.5 font-display text-sm sm:text-[15px] font-semibold text-white shadow-[0_10px_26px_rgba(37,211,102,0.3)] hover:-translate-y-0.5 transition-all"
            >
              <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
              WhatsApp Now
            </a>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 backdrop-blur-md px-5 py-3.5 font-display text-sm sm:text-[15px] font-semibold text-white hover:bg-white hover:text-navy-900 transition-all"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-200">
            {[
              "Child & Pet Safe Solutions",
              "Odorless Gel Treatments",
              "Written Warranty & AMC Plans",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Controls: Prev / Dots / Next */}
      <div className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          aria-label="Previous slide"
          className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-white/10 border border-white/25 text-white hover:bg-gold-400 hover:text-navy-950 hover:border-gold-400 transition-colors backdrop-blur-md"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div
          className="flex items-center gap-2 rounded-full bg-navy-950/60 border border-white/15 px-3 py-1.5 backdrop-blur-md"
          role="tablist"
          aria-label="Hero banner slides"
        >
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.caption}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Slide ${i + 1}: ${slide.caption}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active
                  ? "w-7 bg-gold-400"
                  : "w-2 bg-white/45 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          aria-label="Next slide"
          className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-white/10 border border-white/25 text-white hover:bg-gold-400 hover:text-navy-950 hover:border-gold-400 transition-colors backdrop-blur-md"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Caption Pill */}
      <div
        aria-live="polite"
        className="hidden md:flex absolute bottom-16 right-8 z-10 items-center gap-2 rounded-full glass-navy px-4 py-2 text-xs text-slate-200 shadow-xl"
      >
        <strong className="text-gold-300 font-display font-bold">
          Star Shield:
        </strong>
        <span>{HERO_SLIDES[active].caption}</span>
      </div>
    </section>
  );
}
