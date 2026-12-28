import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { EXTRA_NEARBY_AREAS, LOCATIONS } from "@/data/locations";
import { BUSINESS, buildWhatsAppUrl } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { SocialBrandIcon } from "@/components/SocialIcons";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Pest Control Locations — Vijayawada & Nearby Areas",
  description:
    "Star Pest Management provides fast pest control across Kanuru, Poranki, Penamaluru, Benz Circle, Patamata, Autonagar, Gannavaram, Mangalagiri, Tadepalli, Amaravati, Gudivada & Guntur.",
};

export default function LocationsPage() {
  const vijayawadaAreas = LOCATIONS.filter(
    (l) => l.region === "Vijayawada Locality"
  );
  const nearbyTowns = LOCATIONS.filter((l) => l.region === "Nearby Town");

  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow="Service Coverage"
        title="Vijayawada &"
        highlight="Nearby Locations"
        description="Dispatched directly from Kanuru, Vijayawada for rapid same-day pest control across city neighborhoods and nearby Andhra Pradesh towns."
        breadcrumbs={[{ label: "Locations" }]}
      />

      {/* Vijayawada City Localities */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy-50/60 to-white">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="mb-10">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-3">
              Within Vijayawada City
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Fast Dispatch Across{" "}
              <span className="text-gradient-brand">Vijayawada Localities</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vijayawadaAreas.map((loc, idx) => (
              <Reveal key={loc.slug} delay={idx * 60}>
                <article className="group h-full flex flex-col rounded-2xl bg-white p-6 border border-slate-200 shadow-[0_8px_24px_rgba(9,18,36,0.05)] hover:shadow-[0_20px_45px_rgba(9,18,36,0.12)] hover:border-gold-400/70 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-display font-bold text-emerald-700">
                      <Clock className="h-3 w-3" />
                      {loc.responseTime}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-navy-900">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="hover:text-navy-700"
                    >
                      Pest Control in {loc.name}
                    </Link>
                  </h3>
                  <p className="text-xs font-semibold text-gold-700 mt-0.5">
                    {loc.distanceFromOffice}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {loc.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-[13px] text-slate-700 flex-1">
                    {loc.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 border border-navy-200 px-4 py-1.5 font-display text-xs font-bold text-navy-900 hover:bg-navy-900 hover:text-gold-300 hover:border-navy-900 transition-all"
                    >
                      View {loc.name} Page
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Star Pest Management! I need pest control service in ${loc.name}, Vijayawada. Please share inspection availability.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp enquiry for ${loc.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-whatsapp hover:text-white transition-colors"
                    >
                      <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Towns & Corridors */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="mb-10">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-3">
              Surrounding Towns &amp; Corridors
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Nearby Towns{" "}
              <span className="text-gradient-brand">Around Vijayawada</span>
            </h2>
            <p className="mt-2.5 text-slate-600 max-w-2xl">
              Our mobile technician teams travel daily across Krishna, NTR, and
              Guntur districts for residential, commercial, and warehouse jobs.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyTowns.map((loc, idx) => (
              <Reveal key={loc.slug} delay={idx * 60}>
                <article className="group h-full flex flex-col rounded-2xl bg-slate-50/80 p-6 border border-slate-200 hover:bg-white hover:shadow-[0_20px_45px_rgba(9,18,36,0.12)] hover:border-gold-400/70 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                      <Navigation className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-gold-100 border border-gold-400/40 px-3 py-1 text-[11px] font-display font-bold text-gold-700">
                      {loc.distanceFromOffice}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-navy-900">
                    <Link href={`/locations/${loc.slug}`}>
                      Pest Control in {loc.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {loc.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-[13px] text-slate-700 flex-1">
                    {loc.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white border border-navy-200 px-4 py-1.5 font-display text-xs font-bold text-navy-900 hover:bg-navy-900 hover:text-gold-300 hover:border-navy-900 transition-all"
                    >
                      View {loc.name} Page
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={`tel:${BUSINESS.phone}`}
                      aria-label={`Call for ${loc.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Additional Nearby Colonies & Towns */}
          <Reveal className="mt-14">
            <div className="rounded-3xl bg-navy-luxury p-7 sm:p-9 text-white border border-gold-400/25">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-gold-300 mb-2">
                Additional Colonies &amp; Nearby Areas We Cover
              </h3>
              <p className="text-sm text-slate-300 mb-5">
                Don&apos;t see your exact street listed? Call{" "}
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="font-bold text-white underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>{" "}
                or email{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="font-bold text-gold-300 underline"
                >
                  {BUSINESS.email}
                </a>{" "}
                for rapid doorstep service.
              </p>
              <div className="flex flex-wrap gap-2">
                {EXTRA_NEARBY_AREAS.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-100"
                  >
                    <MapPin className="h-3 w-3 text-gold-400" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <CtaBanner />
        </div>
      </section>
    </div>
  );
}
