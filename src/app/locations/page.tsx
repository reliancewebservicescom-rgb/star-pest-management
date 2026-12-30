import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Clock, Globe2, MapPin, Navigation, Phone } from "lucide-react";
import {
  EXTRA_NEARBY_AREAS,
  INDIA_LOCATIONS,
  INDIA_SERVICE_SEO,
  LOCATIONS,
  STATE_SERVICE_COVERAGE,
} from "@/data/locations";
import { BUSINESS, buildWhatsAppUrl } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { SocialBrandIcon } from "@/components/SocialIcons";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Our Locations & Service Locations Across India",
  description:
    "Services in Bangalore, Chennai, Coimbatore, Mumbai, Thiruvananthapuram, Pune, Delhi, Bhiwandi and Indore, plus services across Andhra Pradesh and Telangana including Vijayawada and nearby areas.",
  keywords: [...INDIA_SERVICE_SEO.keywords],
};

export default function LocationsPage() {
  const vijayawadaAreas = LOCATIONS.filter(
    (l) => l.region === "Vijayawada Locality"
  );
  const nearbyTowns = LOCATIONS.filter((l) => l.region === "Nearby Town");

  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow="Our Locations • Service Locations"
        title="Our Service Locations"
        highlight="Across India"
        description="We proudly provide services across Bangalore, Chennai, Coimbatore, Mumbai, Thiruvananthapuram, Pune, Delhi, Bhiwandi and Indore, along with full coverage across Andhra Pradesh and Telangana."
        breadcrumbs={[{ label: "Locations" }]}
      />

      {/* Our Locations — Major Cities Across India */}
      <section
        id="our-locations"
        className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200/80"
      >
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="mb-10">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-3">
              Our Locations
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Major Cities{" "}
              <span className="text-gradient-brand">We Serve Across India</span>
            </h2>
            <p className="mt-2.5 text-slate-600 max-w-2xl">
              Reliable and professional pest management services across 9 major
              Indian cities for residential, commercial, and industrial needs.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDIA_LOCATIONS.map((loc, idx) => (
              <Reveal key={loc.slug} delay={Math.min(idx, 5) * 55}>
                <article className="group h-full flex flex-col rounded-2xl bg-slate-50/70 p-6 border border-slate-200 hover:bg-white shadow-[0_8px_24px_rgba(9,18,36,0.04)] hover:shadow-[0_20px_45px_rgba(9,18,36,0.12)] hover:border-gold-400/70 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-300 font-display text-sm font-extrabold">
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 border border-gold-400/40 px-3 py-1 text-[11px] font-display font-bold text-gold-700">
                      <Globe2 className="h-3 w-3" />
                      {loc.state}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-navy-900">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="hover:text-navy-700"
                    >
                      {loc.name}
                    </Link>
                  </h3>
                  <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                    {loc.seoKeyword}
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

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white border border-navy-200 px-4 py-1.5 font-display text-xs font-bold text-navy-900 hover:bg-navy-900 hover:text-gold-300 hover:border-navy-900 transition-all"
                    >
                      {loc.seoKeyword}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Star Pest Management! I would like to enquire about ${loc.seoKeyword}.`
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

          {/* Service Locations — Andhra Pradesh & Telangana */}
          <Reveal className="mt-14">
            <div
              id="service-locations"
              className="rounded-3xl bg-navy-luxury p-7 sm:p-10 text-white border border-gold-400/30 shadow-xl"
            >
              <div className="max-w-3xl">
                <span className="eyebrow-pill bg-gold-500/15 border border-gold-300/40 text-gold-300 mb-3">
                  Service Locations
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Andhra Pradesh &amp;{" "}
                  <span className="text-gold-300">Telangana</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                  We provide services across all districts and major cities in
                  Andhra Pradesh and Telangana.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                {STATE_SERVICE_COVERAGE.map((stateItem) => (
                  <div
                    key={stateItem.slug}
                    className="rounded-2xl bg-white/[0.07] border border-white/15 p-5 sm:p-6 hover:border-gold-400/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/20 border border-gold-300/35 text-gold-300">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-extrabold text-white">
                          {stateItem.name}
                        </h3>
                        <span className="text-xs font-semibold text-gold-300">
                          {stateItem.seoKeyword}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {stateItem.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* SEO-Friendly Content Section */}
          <Reveal className="mt-10">
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-7 sm:p-9">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                {INDIA_SERVICE_SEO.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
                {INDIA_SERVICE_SEO.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {INDIA_SERVICE_SEO.keywords.map((keyword) => {
                  const matchedCity = INDIA_LOCATIONS.find(
                    (loc) => loc.seoKeyword === keyword
                  );
                  return matchedCity ? (
                    <Link
                      key={keyword}
                      href={`/locations/${matchedCity.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white border border-navy-200 px-3.5 py-1.5 text-xs font-display font-semibold text-navy-800 hover:bg-navy-900 hover:text-gold-300 hover:border-navy-900 transition-colors"
                    >
                      <MapPin className="h-3 w-3 text-gold-600" />
                      {keyword}
                    </Link>
                  ) : (
                    <Link
                      key={keyword}
                      href="/contact"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 border border-gold-400/50 px-3.5 py-1.5 text-xs font-display font-semibold text-navy-900 hover:bg-gold-200 transition-colors"
                    >
                      <MapPin className="h-3 w-3 text-gold-700" />
                      {keyword}
                    </Link>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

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
