"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  BUSINESS,
  NAV_ITEMS,
  SOCIAL_LINKS,
  buildWhatsAppUrl,
} from "@/data/site";
import { SOCIAL_BRAND_CLASSES, SocialBrandIcon } from "./SocialIcons";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("Sectors");
  const headerRef = useRef<HTMLElement | null>(null);

  // Track scroll for header elevation
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-navy-950 text-slate-200 text-xs sm:text-[13px] border-b border-white/10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 min-h-[38px] py-1.5">
          <div className="hidden md:flex items-center gap-2 min-w-0 truncate text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-gold-400 shrink-0" />
            <span className="truncate">{BUSINESS.fullAddress}</span>
          </div>
          <div className="flex items-center justify-between md:justify-end gap-3 sm:gap-5 w-full md:w-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
              Same-Day Dispatch
            </span>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-gold-300 transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400 shrink-0" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        ref={headerRef}
        className={`sticky top-0 z-[1000] transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/98 backdrop-blur-xl shadow-[0_10px_30px_rgba(9,18,36,0.09)] border-navy-900/10"
            : "bg-white/95 backdrop-blur-md border-navy-900/[0.06]"
        }`}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 h-[76px] lg:h-[82px]">
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="Star Pest Management Home"
            className="group flex items-center gap-2.5 sm:gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-full pr-2"
          >
            <div className="relative h-12 w-12 sm:h-[54px] sm:w-[54px] rounded-full p-[2px] bg-gradient-to-br from-gold-400 via-gold-500 to-navy-600 shadow-[0_4px_14px_rgba(39,65,119,0.22)] shrink-0 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
              <Image
                src={BUSINESS.logo}
                alt="Star Pest Management Logo — Knight Against Pest"
                width={54}
                height={54}
                priority
                className="h-full w-full rounded-full object-cover bg-white"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-[15px] lg:text-[16px] xl:text-[19px] font-extrabold text-navy-900 tracking-tight whitespace-nowrap">
                Star Pest Management
              </span>
              <span className="font-crest text-[9.5px] sm:text-[10px] font-bold text-gold-600 tracking-[0.14em] uppercase mt-0.5 whitespace-nowrap">
                Knight Against Pest
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — Clean Single-Line Layout */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              const isOpen = openDropdown === item.label;

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        className={`relative inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-2 rounded-full font-display text-[13.5px] xl:text-[15px] font-semibold whitespace-nowrap transition-colors ${
                          active
                            ? "text-navy-700 bg-navy-50"
                            : "text-slate-700 hover:text-navy-800 hover:bg-navy-50/70"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={`absolute left-1/2 -translate-x-1/2 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-gold-500 to-navy-600 transition-all duration-300 ${
                            active ? "w-1/2" : "w-0"
                          }`}
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown(isOpen ? null : item.label)
                        }
                        aria-expanded={isOpen}
                        aria-haspopup="menu"
                        aria-label={`Toggle ${item.label} submenu`}
                        className={`-ml-2 p-1.5 rounded-full transition-colors ${
                          active
                            ? "text-navy-700"
                            : "text-slate-500 hover:text-navy-800"
                        }`}
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-gold-600" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {/* Zero-gap hover bridge + elevated dropdown */}
                    <div
                      role="menu"
                      className={`absolute left-1/2 -translate-x-1/2 top-full pt-2.5 transition-all duration-200 origin-top ${
                        item.label === "Services" ? "w-[560px]" : "w-[295px]"
                      } ${
                        isOpen
                          ? "opacity-100 visible translate-y-0 scale-100 pointer-events-auto"
                          : "opacity-0 invisible -translate-y-2 scale-[0.98] pointer-events-none"
                      }`}
                    >
                      <div className="rounded-2xl bg-white p-2.5 border border-slate-200/90 shadow-[0_24px_55px_rgba(9,18,36,0.18)]">
                        <div
                          className={
                            item.label === "Services"
                              ? "grid grid-cols-2 gap-1"
                              : "space-y-0.5"
                          }
                        >
                          {item.children.map((child) => {
                            const childActive = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className={`block rounded-xl px-3 py-2 transition-colors ${
                                  childActive
                                    ? "bg-navy-50 text-navy-900 border-l-2 border-gold-500"
                                    : "text-slate-700 hover:bg-navy-50/85 hover:text-navy-900"
                                }`}
                              >
                                <div className="font-display text-[13.5px] font-semibold leading-snug">
                                  {child.label}
                                </div>
                                <div className="text-[11px] text-slate-500 leading-snug mt-0.5">
                                  {child.description}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                        {item.label === "Services" && (
                          <div className="mt-2 pt-2 border-t border-slate-100">
                            <Link
                              href="/services"
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-center justify-center rounded-xl bg-navy-50 py-2 font-display text-xs font-bold text-navy-800 hover:bg-navy-900 hover:text-gold-300 transition-colors"
                            >
                              View All 12 Services &amp; Search →
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative px-2.5 xl:px-3.5 py-2 rounded-full font-display text-[13.5px] xl:text-[15px] font-semibold whitespace-nowrap transition-colors group ${
                    active
                      ? "text-navy-700 bg-navy-50"
                      : "text-slate-700 hover:text-navy-800 hover:bg-navy-50/70"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-gold-500 to-navy-600 transition-all duration-300 ${
                      active ? "w-1/2" : "w-0 group-hover:w-1/2"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="hidden xl:inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-navy-600/80 px-4 py-2 font-display text-sm font-semibold text-navy-800 hover:bg-navy-700 hover:text-white transition-all duration-200 whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Now
            </a>
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gold-btn btn-shimmer px-4 lg:px-5 py-2.5 font-display text-sm font-bold text-navy-950 shadow-[0_8px_22px_rgba(197,168,60,0.32)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(197,168,60,0.42)] transition-all duration-200 whitespace-nowrap"
            >
              <ShieldCheck className="h-4 w-4" />
              Free Inspection
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-900 border border-navy-900/10 hover:bg-navy-100 transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[1090] bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* Mobile Slide-In Navigation Drawer */}
      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile Navigation"
        className={`fixed top-0 right-0 z-[1100] h-dvh w-[min(350px,88vw)] bg-white shadow-[-14px_0_45px_rgba(9,18,36,0.25)] flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5"
          >
            <div className="h-10 w-10 rounded-full p-[2px] bg-gradient-to-br from-gold-400 to-navy-600 shrink-0">
              <Image
                src={BUSINESS.logo}
                alt="Star Pest Management Logo"
                width={40}
                height={40}
                className="h-full w-full rounded-full object-cover bg-white"
              />
            </div>
            <div className="leading-tight">
              <div className="font-display text-sm font-extrabold text-navy-900">
                Star Pest Management
              </div>
              <div className="font-crest text-[9px] font-bold tracking-[0.14em] text-gold-600 uppercase">
                Knight Against Pest
              </div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-navy-900 hover:bg-navy-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            const expanded = mobileExpanded === item.label;

            if (item.children) {
              return (
                <div
                  key={item.label}
                  className="rounded-xl overflow-hidden border border-transparent"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex-1 px-3.5 py-3 rounded-xl font-display text-[15px] font-semibold transition-colors ${
                        active
                          ? "text-navy-700 bg-navy-50"
                          : "text-navy-900 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded(expanded ? null : item.label)
                      }
                      aria-expanded={expanded}
                      aria-label={`Expand ${item.label} links`}
                      className="p-2.5 text-slate-600 hover:text-navy-900"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          expanded ? "rotate-180 text-gold-600" : ""
                        }`}
                      />
                    </button>
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      expanded ? "max-h-[680px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="ml-3 pl-3 border-l-2 border-gold-400/50 py-1 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                            pathname === child.href
                              ? "bg-gold-50 text-navy-900 font-semibold"
                              : "text-slate-600 hover:bg-slate-50 hover:text-navy-900"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-3 rounded-xl font-display text-[15px] font-semibold transition-colors ${
                  active
                    ? "bg-navy-50 text-navy-700 border-l-[3px] border-gold-500"
                    : "text-navy-900 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2.5">
          <a
            href={`tel:${BUSINESS.phone}`}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-navy-btn py-3 font-display text-sm font-semibold text-white shadow-md"
          >
            <Phone className="h-4 w-4 text-gold-300" />
            Call {BUSINESS.phoneDisplay}
          </a>
          <a
            href={buildWhatsAppUrl(
              "Hello Star Pest Management! I would like to book a free pest inspection in Vijayawada."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp-btn py-3 font-display text-sm font-semibold text-white shadow-md"
          >
            <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
            WhatsApp Enquiry
          </a>

          {/* Social Links inside Mobile Drawer (Original Brand Colors) */}
          <div className="flex items-center justify-center gap-2.5 pt-2">
            {SOCIAL_LINKS.filter((s) => s.id !== "phone").map((item) => {
              const style = SOCIAL_BRAND_CLASSES[item.id] ?? SOCIAL_BRAND_CLASSES.phone;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.tooltip}
                  className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md ring-1 ring-black/5 hover:scale-110 transition-transform ${style.bg} ${style.glow}`}
                >
                  <SocialBrandIcon id={item.id} className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
