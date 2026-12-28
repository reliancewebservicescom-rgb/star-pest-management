"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/site";
import { SERVICES } from "@/data/services";
import { useToast } from "./ToastProvider";

export function QuickQuoteBar() {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");

    if (!trimmedName) {
      setError("Please enter your full name.");
      return;
    }
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setError("");
    const msg =
      `Hello *${BUSINESS.name}*!\n` +
      `I would like to book a *Free Pest Inspection*.\n\n` +
      `Name: ${trimmedName}\n` +
      `Phone: ${phone.trim()}\n` +
      `Service Needed: ${service}\n` +
      `Location: Vijayawada`;

    showToast("Opening WhatsApp to confirm your free inspection...");
    setName("");
    setPhone("");
    setTimeout(() => {
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    }, 300);
  };

  return (
    <section
      aria-label="Quick Inspection Request"
      className="relative z-20 -mt-10 sm:-mt-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px] md:pl-10 lg:pl-6">
        <div className="rounded-3xl bg-white p-5 sm:p-7 shadow-[0_22px_55px_rgba(9,18,36,0.13)] border border-navy-900/10 border-t-[4px] border-t-gold-500">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-navy-900 inline">
                Book a Free Site Inspection Today
              </h2>
              <span className="text-sm text-slate-500 ml-0 sm:ml-2 block sm:inline">
                — Instant callback or WhatsApp estimate across Vijayawada
              </span>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full shrink-0 w-fit">
              <ShieldCheck className="h-3.5 w-3.5" />
              100% Free inspection • No hidden charges
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.15fr_auto] gap-3"
          >
            <label htmlFor="quick-name" className="sr-only">
              Your Full Name
            </label>
            <input
              id="quick-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="Your Full Name *"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-navy-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-600/20 transition"
            />

            <label htmlFor="quick-phone" className="sr-only">
              Mobile Number
            </label>
            <input
              id="quick-phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (error) setError("");
              }}
              placeholder="Mobile Number (10 digits) *"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-navy-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-600/20 transition"
            />

            <label htmlFor="quick-service" className="sr-only">
              Select Service
            </label>
            <select
              id="quick-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-navy-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-600/20 transition"
            >
              {SERVICES.map((svc) => (
                <option key={svc.slug} value={svc.title}>
                  {svc.shortTitle}
                </option>
              ))}
              <option value="Commercial / Industrial AMC">
                Commercial / Industrial AMC
              </option>
            </select>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-btn btn-shimmer px-6 py-3 font-display text-sm font-bold text-white shadow-[0_10px_24px_rgba(39,65,119,0.28)] hover:-translate-y-0.5 transition-transform whitespace-nowrap"
            >
              Get Free Quote
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {error && (
            <p role="alert" className="mt-2.5 text-xs font-semibold text-red-600">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
