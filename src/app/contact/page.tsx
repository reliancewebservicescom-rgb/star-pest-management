import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS, SERVICE_AREAS, buildWhatsAppUrl } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact Us — Book Free Pest Inspection in Vijayawada",
  description:
    "Contact Star Pest Management at 19-377, Sai Neelima Towers, Vinayak Nagar, Kanuru, Vijayawada – 520007. Call or WhatsApp +91 94901 43000 for a free pest inspection.",
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialService = params?.service;

  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow="Contact Us"
        title="Book Your"
        highlight="Free Inspection & Estimate"
        description="Reach Star Pest Management directly by phone, WhatsApp, or submit the enquiry form below. Our Kanuru team responds promptly across Vijayawada."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy-50/50 to-white">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.15fr] gap-8 lg:gap-10 items-start">
            {/* Contact Info Stack */}
            <div className="space-y-4">
              <Reveal direction="left">
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-slate-200 shadow-xs hover:border-gold-400 transition-colors">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-navy-900">
                      Office Address
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      19-377, Sai Neelima Towers,
                      <br />
                      Vinayak Nagar, Kanuru,
                      <br />
                      Vijayawada – 520007, Andhra Pradesh
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="left" delay={60}>
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-slate-200 shadow-xs hover:border-gold-400 transition-colors">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-navy-900">
                      Phone &amp; WhatsApp
                    </h2>
                    <p className="mt-1 text-sm">
                      <a
                        href={`tel:${BUSINESS.phone}`}
                        className="font-bold text-navy-900 hover:text-gold-700 transition-colors"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </p>
                    <p className="mt-1 text-sm">
                      <a
                        href={buildWhatsAppUrl(
                          "Hello Star Pest Management!"
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-emerald-700 hover:underline"
                      >
                        Chat directly on WhatsApp →
                      </a>
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="left" delay={120}>
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-slate-200 shadow-xs hover:border-gold-400 transition-colors">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-navy-900">
                      Email
                    </h2>
                    <p className="mt-1 text-sm">
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="text-slate-700 hover:text-navy-900 font-medium break-all"
                      >
                        {BUSINESS.email}
                      </a>
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="left" delay={180}>
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-slate-200 shadow-xs hover:border-gold-400 transition-colors">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-navy-900">
                      Working Hours
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {BUSINESS.workingHours}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-emerald-700">
                      Emergency &amp; after-hours commercial support available
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="left" delay={240}>
                <div className="rounded-2xl bg-navy-950 p-6 text-white border border-gold-400/25">
                  <h2 className="font-display text-base font-bold text-gold-300 mb-3">
                    Primary Service Areas
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_AREAS.map((area) => (
                      <span
                        key={area}
                        className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-medium text-slate-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Interactive Form */}
            <Reveal direction="right">
              <ContactForm initialService={initialService} />
            </Reveal>
          </div>

          {/* Embedded Google Map */}
          <Reveal className="mt-14">
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(9,18,36,0.12)] border border-slate-200">
              <iframe
                title="Star Pest Management Location — Kanuru, Vijayawada"
                src={BUSINESS.mapsEmbedUrl}
                className="w-full h-[380px] sm:h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="sm:absolute sm:bottom-5 sm:left-5 bg-white/95 backdrop-blur-md p-5 sm:rounded-2xl sm:max-w-xs border-t-[3px] sm:border-t-0 sm:border-l-[4px] border-gold-500 shadow-xl">
                <strong className="block font-display text-base font-extrabold text-navy-900">
                  {BUSINESS.name}
                </strong>
                <span className="mt-1 block text-xs text-slate-600 leading-relaxed">
                  {BUSINESS.fullAddress}
                </span>
                <a
                  href={BUSINESS.mapsLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-display text-xs font-bold text-navy-700 hover:text-gold-700 transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
