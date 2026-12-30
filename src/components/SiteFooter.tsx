import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS,
  SOCIAL_LINKS,
  buildWhatsAppUrl,
} from "@/data/site";
import { SOCIAL_BRAND_CLASSES, SocialBrandIcon } from "./SocialIcons";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 relative overflow-hidden">
      {/* Subtle gold top hairline */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-navy-800 via-gold-400 to-navy-800"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/[0.06] blur-3xl"
      />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-24 md:pb-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.95fr_1.1fr] gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3.5 mb-5 group">
              <div className="h-14 w-14 rounded-full p-[2px] bg-gradient-to-br from-gold-400 to-gold-600 shrink-0 shadow-lg">
                <Image
                  src={BUSINESS.logo}
                  alt="Star Pest Management Logo"
                  width={56}
                  height={56}
                  className="h-full w-full rounded-full object-cover bg-white"
                />
              </div>
              <div>
                <strong className="block font-display text-lg font-extrabold text-white leading-tight group-hover:text-gold-300 transition-colors">
                  {BUSINESS.name}
                </strong>
                <span className="font-crest text-[10.5px] font-bold tracking-[0.16em] text-gold-300 uppercase">
                  {BUSINESS.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm mb-6">
              Your trusted partner in safe, modern, and eco-responsible pest
              management for homes, commercial spaces, and industrial facilities
              across Andhra Pradesh, Telangana &amp; major cities in India.
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a
                href={buildWhatsAppUrl(
                  "Hello Star Pest Management! I would like to book a free pest inspection."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold-btn btn-shimmer px-5 py-2.5 font-display text-xs font-bold text-navy-950 shadow-[0_8px_20px_rgba(197,168,60,0.28)] hover:-translate-y-0.5 transition-transform"
              >
                <ShieldCheck className="h-4 w-4" />
                Book Free Inspection
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.filter((s) => s.id !== "phone").map((item) => {
                const style = SOCIAL_BRAND_CLASSES[item.id] ?? SOCIAL_BRAND_CLASSES.phone;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.tooltip}
                    className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md ring-1 ring-white/20 hover:-translate-y-1 hover:scale-110 transition-all duration-300 ${style.bg} ${style.glow}`}
                  >
                    <SocialBrandIcon id={item.id} className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base font-bold text-white mb-5 pb-2.5 relative">
              Quick Links
              <span className="absolute left-0 bottom-0 h-[2.5px] w-9 rounded-full bg-gold-500" />
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "All 12 Services", href: "/services" },
                { label: "Residential Sector", href: "/sectors/residential" },
                { label: "Commercial AMC", href: "/sectors/commercial" },
                { label: "Industrial Defense", href: "/sectors/industrial" },
                { label: "Process & Why Us", href: "/process" },
                { label: "Our Locations", href: "/locations" },
                { label: "Google Reviews & FAQ", href: "/reviews" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center text-slate-300 hover:text-gold-300 hover:translate-x-1 transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="font-display text-base font-bold text-white mb-5 pb-2.5 relative">
              Core Services
              <span className="absolute left-0 bottom-0 h-[2.5px] w-9 rounded-full bg-gold-500" />
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Anti-Termite Control", slug: "anti-termite-control" },
                { label: "Cockroach Gel Treatment", slug: "cockroach-control" },
                { label: "Bed Bug Elimination", slug: "bed-bug-elimination" },
                { label: "Rodent & Rat Control", slug: "rodent-rat-management" },
                { label: "Mosquito Fogging", slug: "mosquito-control-fogging" },
                { label: "Wood Borer Preservation", slug: "wood-borer-preservation" },
                { label: "Disinfection & Sanitization", slug: "disinfection-sanitization" },
                { label: "Bird Netting & Spikes", slug: "bird-netting-spikes" },
              ].map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center text-slate-300 hover:text-gold-300 hover:translate-x-1 transition-all duration-200"
                  >
                    {svc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Reach Us */}
          <div>
            <h4 className="font-display text-base font-bold text-white mb-5 pb-2.5 relative">
              Reach Us
              <span className="absolute left-0 bottom-0 h-[2.5px] w-9 rounded-full bg-gold-500" />
            </h4>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="h-[18px] w-[18px] text-gold-400 shrink-0 mt-0.5" />
                <span>{BUSINESS.fullAddress}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-[18px] w-[18px] text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="font-semibold text-white hover:text-gold-300 transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <span className="block text-xs text-emerald-400 mt-0.5">
                    Phone &amp; WhatsApp Available
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-[18px] w-[18px] text-gold-400 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="hover:text-gold-300 transition-colors break-all"
                >
                  {BUSINESS.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-[18px] w-[18px] text-gold-400 shrink-0 mt-0.5" />
                <span>{BUSINESS.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-400 text-center sm:text-left">
          <span>
            &copy; {year} {BUSINESS.name}. All Rights Reserved.
          </span>
          <span>
            Residential • Commercial • Industrial Pest Control — Vijayawada
          </span>
        </div>
      </div>
    </footer>
  );
}
