"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/content";

interface FaqAccordionProps {
  items: FaqItem[];
  showCategories?: boolean;
}

export function FaqAccordion({
  items,
  showCategories = false,
}: FaqAccordionProps) {
  const categories = ["All", "Safety", "Booking", "AMC", "Service Areas"] as const;
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const visibleItems =
    selectedCat === "All"
      ? items
      : items.filter((item) => item.category === selectedCat);

  return (
    <div>
      {showCategories && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCat(cat);
                  setOpenIndex(0);
                }}
                className={`rounded-full px-4 py-1.5 font-display text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-navy-btn text-white shadow-md"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-navy-600"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-3.5 max-w-3xl mx-auto">
        {visibleItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className={`rounded-2xl bg-white border transition-all duration-300 ${
                isOpen
                  ? "border-gold-400 shadow-[0_14px_34px_rgba(9,18,36,0.08)]"
                  : "border-slate-200 hover:border-navy-200 shadow-xs"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
              >
                <span className="font-display text-[15px] sm:text-base font-bold text-navy-900">
                  {item.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    isOpen
                      ? "bg-navy-900 text-gold-300 rotate-45"
                      : "bg-navy-50 text-navy-700"
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-5 sm:px-6 pb-5 text-sm sm:text-[15px] text-slate-600 leading-relaxed border-t border-slate-100/80 pt-3">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
