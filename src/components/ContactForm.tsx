"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/site";
import { SERVICES } from "@/data/services";
import { SocialBrandIcon } from "./SocialIcons";
import { useToast } from "./ToastProvider";

interface ContactFormProps {
  initialService?: string;
}

export function ContactForm({ initialService }: ContactFormProps) {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [property, setProperty] = useState("Residential (Home / Apartment)");
  const [service, setService] = useState(
    initialService || SERVICES[0].title
  );
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [minDate, setMinDate] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setMinDate(today);
  }, []);

  useEffect(() => {
    if (initialService) {
      const matched = SERVICES.find(
        (s) =>
          s.title.toLowerCase() === initialService.toLowerCase() ||
          s.shortTitle.toLowerCase() === initialService.toLowerCase() ||
          s.slug.toLowerCase() === initialService.toLowerCase()
      );
      setService(matched ? matched.title : initialService);
    }
  }, [initialService]);

  const validate = () => {
    if (!name.trim()) {
      setError("Please enter your full name.");
      return false;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return false;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address or leave it blank.");
      return false;
    }
    setError("");
    return true;
  };

  const buildMsg = (header: string) =>
    `Hello *${BUSINESS.name}*!\n${header}:\n\n` +
    `Name: ${name.trim()}\n` +
    `Mobile: ${phone.trim()}\n` +
    `Email: ${email.trim() || "Not provided"}\n` +
    `Property Type: ${property}\n` +
    `Service: ${service}\n` +
    `Preferred Date: ${date || "Earliest available"}\n` +
    `Details: ${message.trim() || "Please call to schedule an inspection."}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const msg = buildMsg("New Website Pest Control Enquiry");
    setSubmitted(true);
    showToast("Thank you! Opening WhatsApp with your enquiry details.");
    setTimeout(() => {
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    }, 350);
  };

  const handleWhatsAppDirect = () => {
    if (!validate()) return;
    const msg = buildMsg("Quick WhatsApp Enquiry");
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    showToast("WhatsApp enquiry launched successfully!");
  };

  const inputCls =
    "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-navy-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-navy-600/20 transition";

  return (
    <div className="rounded-3xl bg-white p-6 sm:p-9 border border-slate-200 shadow-[0_20px_50px_rgba(9,18,36,0.09)] border-t-[4px] border-t-gold-500">
      <h2 className="font-display text-2xl font-extrabold text-navy-900">
        Send a Service Enquiry
      </h2>
      <p className="mt-1.5 text-sm text-slate-600">
        Fill in your details below to send instantly via WhatsApp or request a
        callback from our Kanuru office.
      </p>

      {submitted && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <strong className="font-display">Enquiry Prepared!</strong>
            <p className="text-emerald-800 mt-0.5">
              WhatsApp should open with your pre-filled details. You can also
              call us directly at{" "}
              <a
                href={`tel:${BUSINESS.phone}`}
                className="font-bold underline"
              >
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setPhone("");
                setEmail("");
                setDate("");
                setMessage("");
              }}
              className="mt-2 text-xs font-bold text-emerald-900 underline"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-display text-xs font-bold uppercase tracking-wider text-navy-800 mb-1.5"
            >
              Full Name *
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Suresh Reddy"
              className={inputCls}
            />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block font-display text-xs font-bold uppercase tracking-wider text-navy-800 mb-1.5"
            >
              Mobile Number *
            </label>
            <input
              id="contact-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className={inputCls}
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-display text-xs font-bold uppercase tracking-wider text-navy-800 mb-1.5"
            >
              Email (Optional)
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputCls}
            />
          </div>

          <div>
            <label
              htmlFor="contact-property"
              className="block font-display text-xs font-bold uppercase tracking-wider text-navy-800 mb-1.5"
            >
              Property Type
            </label>
            <select
              id="contact-property"
              value={property}
              onChange={(e) => setProperty(e.target.value)}
              className={inputCls}
            >
              <option>Residential (Home / Apartment)</option>
              <option>Villa / Independent House</option>
              <option>Commercial (Office / Shop / Restaurant)</option>
              <option>Hotel / Hospital / School</option>
              <option>Industrial (Factory / Warehouse)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="block font-display text-xs font-bold uppercase tracking-wider text-navy-800 mb-1.5"
            >
              Service Required
            </label>
            <select
              id="contact-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={inputCls}
            >
              {SERVICES.map((svc) => (
                <option key={svc.slug} value={svc.title}>
                  {svc.title}
                </option>
              ))}
              <option value="Annual Maintenance Contract (AMC)">
                Annual Maintenance Contract (AMC)
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-date"
              className="block font-display text-xs font-bold uppercase tracking-wider text-navy-800 mb-1.5"
            >
              Preferred Inspection Date
            </label>
            <input
              id="contact-date"
              type="date"
              min={minDate || undefined}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-display text-xs font-bold uppercase tracking-wider text-navy-800 mb-1.5"
          >
            Address / Area &amp; Pest Issue Details
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us your locality in Vijayawada, property size (e.g., 2BHK, 3000 sq.ft), and the pest issue you are facing..."
            className={inputCls}
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-semibold text-red-600">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-btn btn-shimmer px-6 py-3.5 font-display text-sm font-bold text-white shadow-[0_10px_26px_rgba(39,65,119,0.28)] hover:-translate-y-0.5 transition-transform"
          >
            <Send className="h-4 w-4" />
            Submit &amp; Request Callback
          </button>
          <button
            type="button"
            onClick={handleWhatsAppDirect}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp-btn px-6 py-3.5 font-display text-sm font-bold text-white shadow-[0_10px_26px_rgba(37,211,102,0.28)] hover:-translate-y-0.5 transition-transform"
          >
            <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
            Send via WhatsApp
          </button>
        </div>
      </form>
    </div>
  );
}
