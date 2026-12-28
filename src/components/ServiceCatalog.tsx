"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Search, X } from "lucide-react";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type ServiceItem,
} from "@/data/services";
import { buildWhatsAppUrl } from "@/data/site";
import { ServiceIcon } from "./ServiceIcon";
import { SocialBrandIcon } from "./SocialIcons";

interface ServiceCatalogProps {
  showSearch?: boolean;
  limit?: number;
}

export function ServiceCatalog({
  showSearch = false,
  limit,
}: ServiceCatalogProps) {
  const [filter, setFilter] = useState<ServiceCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  // Close modal on Escape & lock scroll
  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = SERVICES.filter((svc) => {
      const catMatch = filter === "all" || svc.categories.includes(filter);
      if (!catMatch) return false;
      if (!q) return true;
      return (
        svc.title.toLowerCase().includes(q) ||
        svc.summary.toLowerCase().includes(q) ||
        svc.tag.toLowerCase().includes(q) ||
        svc.idealFor.toLowerCase().includes(q)
      );
    });
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [filter, query, limit]);

  return (
    <>
      {/* Filter Controls & Optional Search */}
      <div className="flex flex-col items-center gap-4 mb-10">
        <div
          role="group"
          aria-label="Filter Pest Control Services"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {SERVICE_CATEGORIES.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(cat.id)}
                className={`rounded-full px-4 sm:px-5 py-2 font-display text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-navy-btn text-white shadow-[0_8px_20px_rgba(39,65,119,0.28)]"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-navy-600 hover:text-navy-800"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {showSearch && (
          <div className="relative w-full max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search termites, cockroach, bed bugs, netting..."
              aria-label="Search pest control services"
              className="w-full rounded-full border border-slate-300 bg-white pl-11 pr-10 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 shadow-xs focus:border-navy-600 focus:outline-none focus:ring-2 focus:ring-navy-600/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-navy-900"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Cards Grid */}
      {filteredServices.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center max-w-md mx-auto shadow-xs">
          <p className="font-display text-lg font-bold text-navy-900">
            No matching services found
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search or selecting &ldquo;All Services&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter("all");
              setQuery("");
            }}
            className="mt-4 rounded-full bg-navy-btn px-5 py-2 font-display text-sm font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((svc, idx) => (
            <article
              key={svc.slug}
              style={{ animationDelay: `${Math.min(idx, 5) * 45}ms` }}
              className="animate-page-enter group relative flex flex-col rounded-2xl bg-white p-6 border border-slate-200/90 shadow-[0_8px_24px_rgba(9,18,36,0.05)] hover:shadow-[0_20px_45px_rgba(9,18,36,0.12)] hover:-translate-y-1.5 hover:border-gold-400/70 transition-all duration-300"
            >
              {/* Top gold accent reveal line */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-6 right-6 h-[3px] rounded-b-full bg-gradient-to-r from-navy-600 via-gold-400 to-navy-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"
              />

              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-navy-50 text-navy-700 border border-navy-100 group-hover:bg-navy-900 group-hover:text-gold-300 group-hover:border-navy-900 transition-all duration-300">
                  <ServiceIcon name={svc.icon} className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-gold-100 border border-gold-400/40 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-gold-700">
                  {svc.tag}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-navy-900 group-hover:text-navy-700 transition-colors">
                <Link
                  href={`/services/${svc.slug}`}
                  className="hover:underline decoration-gold-500 underline-offset-4"
                >
                  {svc.shortTitle}
                </Link>
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {svc.summary}
              </p>

              <ul className="mt-4 space-y-2 text-[13.5px] text-slate-700 flex-1">
                {svc.highlights.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 border border-navy-200 px-3.5 py-1.5 font-display text-xs font-bold text-navy-900 hover:bg-navy-900 hover:text-gold-300 hover:border-navy-900 transition-all"
                  >
                    View Service Page
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelected(svc)}
                    className="font-display text-xs font-semibold text-slate-500 hover:text-navy-900 underline underline-offset-2 transition-colors"
                  >
                    Quick View
                  </button>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Star Pest Management! I am interested in *${svc.title}* in Vijayawada. Please share details and schedule a free inspection.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${svc.shortTitle} on WhatsApp`}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-whatsapp hover:text-white hover:border-whatsapp transition-all duration-200"
                >
                  <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* React-based Accessible Service Quick View Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="svc-modal-title"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[1400] flex items-center justify-center bg-navy-950/70 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border-t-[5px] border-t-gold-500"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-navy-900 hover:bg-navy-100 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-10">
              <span className="inline-block rounded-full bg-gold-100 border border-gold-400/40 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-gold-700 mb-2">
                {selected.sectorLabel}
              </span>
              <h3
                id="svc-modal-title"
                className="font-display text-2xl font-extrabold text-navy-900 leading-tight"
              >
                {selected.title}
              </h3>
            </div>

            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {selected.description}
            </p>

            <h4 className="mt-5 font-display text-xs font-bold uppercase tracking-wider text-navy-700">
              What&apos;s Included in This Treatment
            </h4>
            <ul className="mt-2.5 space-y-2">
              {selected.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-2xl bg-navy-50 border border-navy-100 p-4 text-sm text-slate-700">
              <strong className="text-navy-900 font-display">Ideal For:</strong>{" "}
              {selected.idealFor}
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  `Hello Star Pest Management! I would like a free inspection and quotation for *${selected.title}*. Please share availability and pricing.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 min-w-[160px] items-center justify-center gap-2 rounded-full bg-whatsapp-btn px-5 py-3 font-display text-sm font-semibold text-white shadow-md hover:-translate-y-0.5 transition-transform"
              >
                <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
                WhatsApp Quote
              </a>
              <Link
                href={`/contact?service=${encodeURIComponent(selected.title)}`}
                onClick={() => setSelected(null)}
                className="inline-flex flex-1 min-w-[160px] items-center justify-center gap-2 rounded-full bg-navy-btn px-5 py-3 font-display text-sm font-semibold text-white shadow-md hover:-translate-y-0.5 transition-transform"
              >
                Book Inspection
              </Link>
              <Link
                href={`/services/${selected.slug}`}
                onClick={() => setSelected(null)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-navy-200 px-5 py-2.5 font-display text-sm font-semibold text-navy-800 hover:bg-navy-50 transition-colors"
              >
                View Complete Service Page
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
