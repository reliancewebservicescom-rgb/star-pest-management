"use client";

import { SOCIAL_LINKS } from "@/data/site";
import { SOCIAL_BRAND_CLASSES, SocialBrandIcon } from "./SocialIcons";

export function SocialSidebar() {
  return (
    <>
      {/* Desktop & Tablet Fixed Left Vertical Social Bar (Original Brand Colors) */}
      <aside
        aria-label="Social Media Links"
        className="hidden md:flex fixed left-3 lg:left-4 top-1/2 -translate-y-1/2 z-[950] flex-col items-center pointer-events-auto"
      >
        {/* Top Glowing Accent Line */}
        <div
          aria-hidden="true"
          className="w-[2px] h-10 bg-gradient-to-b from-transparent via-gold-400 to-gold-500 rounded-full mb-2 animate-rail-line"
        />

        {/* Glass Pill Container */}
        <div className="relative flex flex-col items-center gap-2.5 rounded-full bg-navy-950/92 p-2 backdrop-blur-xl border border-gold-400/40 shadow-[0_18px_45px_rgba(9,18,36,0.38)]">
          {/* Subtle animated border ring shimmer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[1px] rounded-full bg-gradient-to-b from-gold-400/45 via-transparent to-navy-400/35 opacity-60"
          />

          {SOCIAL_LINKS.map((item, idx) => {
            const style = SOCIAL_BRAND_CLASSES[item.id] ?? SOCIAL_BRAND_CLASSES.phone;
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={item.tooltip}
                style={{ animationDelay: `${idx * 80 + 150}ms` }}
                className={`animate-social-item group relative flex h-10 w-10 items-center justify-center rounded-full shadow-md ring-1 ring-white/25 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:translate-x-2 hover:scale-115 hover:ring-white/60 ${style.bg} ${style.glow} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400`}
              >
                <span className="transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                  <SocialBrandIcon id={item.id} className="h-[18px] w-[18px]" />
                </span>

                {item.id === "whatsapp" && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#4ade80] ring-2 ring-navy-950 animate-pulse-dot"
                  />
                )}

                <span
                  className={`pointer-events-none absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 flex items-center gap-2 whitespace-nowrap rounded-full ${style.tooltipBg} px-3.5 py-1.5 text-xs font-display font-semibold tracking-wide text-white shadow-xl opacity-0 -translate-x-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white/85" />
                  {item.tooltip}
                </span>
              </a>
            );
          })}
        </div>

        {/* Bottom Vertical "CONNECT" Label + Accent Line */}
        <div
          aria-hidden="true"
          className="mt-2.5 flex flex-col items-center gap-2 select-none"
        >
          <div className="w-[2px] h-8 bg-gradient-to-b from-gold-500 via-gold-400/60 to-transparent rounded-full animate-rail-line" />
          <span
            className="text-[9px] font-display font-bold uppercase tracking-[0.26em] text-navy-900/75 bg-white/90 px-1 py-1.5 rounded-full shadow-sm backdrop-blur border border-navy-900/10"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Connect
          </span>
        </div>
      </aside>

      {/* Mobile Always-Visible Bottom Social Media Bar (Original Brand Colors) */}
      <nav
        aria-label="Mobile Social Media Bar"
        className="md:hidden fixed inset-x-0 bottom-0 z-[970] bg-navy-950/96 backdrop-blur-xl border-t border-gold-400/40 shadow-[0_-10px_30px_rgba(9,18,36,0.35)] px-1.5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-6 gap-1 max-w-md mx-auto">
          {SOCIAL_LINKS.map((item) => {
            const style = SOCIAL_BRAND_CLASSES[item.id] ?? SOCIAL_BRAND_CLASSES.phone;
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-label={item.tooltip}
                className="flex flex-col items-center justify-center gap-1 py-0.5 rounded-xl active:scale-95 transition-transform"
              >
                <span
                  className={`relative flex h-9 w-9 items-center justify-center rounded-full shadow-md ring-1 ring-white/25 ${style.bg}`}
                >
                  <SocialBrandIcon id={item.id} className="h-[17px] w-[17px]" />
                  {item.id === "whatsapp" && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#4ade80] ring-2 ring-navy-950 animate-pulse-dot"
                    />
                  )}
                </span>
                <span className="text-[10px] font-display font-semibold text-slate-200 leading-none tracking-tight">
                  {style.shortLabel}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
