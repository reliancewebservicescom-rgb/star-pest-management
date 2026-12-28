import { Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/site";
import { SocialBrandIcon } from "./SocialIcons";

interface CtaBannerProps {
  title?: string;
  description?: string;
  whatsappText?: string;
}

export function CtaBanner({
  title = "Need Urgent Pest Control in Vijayawada?",
  description = "Don't let termites, cockroaches, bed bugs, or rodents disrupt your home or business. Get a free on-site inspection and instant quote from our Star Pest Management team today.",
  whatsappText = "Hello Star Pest Management! I need urgent pest control service in Vijayawada.",
}: CtaBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-navy-luxury p-8 sm:p-11 lg:p-14 text-white shadow-[0_24px_55px_rgba(9,18,36,0.22)] border border-gold-400/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-gold-400/15 blur-3xl"
      />
      <div className="relative flex flex-col lg:flex-row items-center justify-between gap-7 text-center lg:text-left">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
            {title}
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3 shrink-0">
          <a
            href={`tel:${BUSINESS.phone}`}
            className="inline-flex items-center gap-2 rounded-full bg-gold-btn btn-shimmer px-6 py-3.5 font-display text-sm sm:text-base font-bold text-navy-950 shadow-[0_10px_28px_rgba(197,168,60,0.35)] hover:-translate-y-0.5 transition-transform whitespace-nowrap"
          >
            <Phone className="h-4 w-4" />
            Call {BUSINESS.phoneDisplay}
          </a>
          <a
            href={buildWhatsAppUrl(whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp-btn px-6 py-3.5 font-display text-sm sm:text-base font-semibold text-white shadow-[0_10px_26px_rgba(37,211,102,0.3)] hover:-translate-y-0.5 transition-transform whitespace-nowrap"
          >
            <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
