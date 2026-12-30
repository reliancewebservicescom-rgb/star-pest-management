import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  INDIA_LOCATIONS,
  LOCATIONS,
  getIndiaLocationBySlug,
  getLocationBySlug,
} from "@/data/locations";
import { SERVICES } from "@/data/services";
import { BUSINESS, buildWhatsAppUrl } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { ServiceIcon } from "@/components/ServiceIcon";
import { SocialBrandIcon } from "@/components/SocialIcons";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";

export function generateStaticParams() {
  return [...LOCATIONS, ...INDIA_LOCATIONS].map((loc) => ({
    slug: loc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (loc) {
    return {
      title: `${loc.headline} — Star Pest Management`,
      description: `${loc.description} Call ${BUSINESS.phoneDisplay} or email ${BUSINESS.email} for a free site inspection in ${loc.name}.`,
    };
  }
  const indiaLoc = getIndiaLocationBySlug(slug);
  if (!indiaLoc) return {};
  return {
    title: `${indiaLoc.headline} — ${indiaLoc.seoKeyword}`,
    description: `${indiaLoc.description} Call ${BUSINESS.phoneDisplay} or email ${BUSINESS.email} to enquire about ${indiaLoc.seoKeyword}.`,
    keywords: [
      indiaLoc.seoKeyword,
      indiaLoc.headline,
      `pest control ${indiaLoc.name}`,
      "Services across Andhra Pradesh",
      "Services across Telangana",
    ],
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  const indiaLoc = !loc ? getIndiaLocationBySlug(slug) : undefined;
  if (!loc && !indiaLoc) notFound();

  const coreServices = SERVICES.slice(0, 6);

  if (indiaLoc) {
    return (
      <div className="animate-page-enter">
        <PageBanner
          eyebrow={`Our Locations • ${indiaLoc.state}`}
          title={indiaLoc.seoKeyword}
          highlight={indiaLoc.name}
          description={indiaLoc.description}
          breadcrumbs={[
            { label: "Locations", href: "/locations" },
            { label: indiaLoc.name },
          ]}
        />

        <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
            <div>
              <Reveal>
                <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-3">
                  {indiaLoc.seoKeyword}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                  {indiaLoc.headline}
                </h2>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  {indiaLoc.description} We proudly deliver{" "}
                  <strong className="text-navy-900">
                    {indiaLoc.seoKeyword}
                  </strong>{" "}
                  using CIBRC-approved, eco-safe formulations for residential,
                  commercial, and industrial properties.
                </p>

                <h3 className="mt-8 font-display text-lg font-bold text-navy-900">
                  Key {indiaLoc.seoKeyword}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {indiaLoc.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700"
                    >
                      <Check className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-8 font-display text-lg font-bold text-navy-900">
                  Explore Other Major Service Cities
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {INDIA_LOCATIONS.filter((c) => c.slug !== indiaLoc.slug).map(
                    (city) => (
                      <Link
                        key={city.slug}
                        href={`/locations/${city.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 border border-navy-200 px-3.5 py-1.5 text-xs font-display font-semibold text-navy-800 hover:bg-navy-900 hover:text-gold-300 hover:border-navy-900 transition-colors"
                      >
                        <MapPin className="h-3.5 w-3.5 text-gold-600" />
                        {city.name}
                      </Link>
                    )
                  )}
                </div>
              </Reveal>
            </div>

            <aside className="lg:sticky lg:top-[104px] space-y-5">
              <Reveal direction="right">
                <div className="rounded-3xl bg-navy-luxury text-white p-6 sm:p-7 border border-gold-400/30 shadow-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 px-3 py-1 font-display text-[11px] font-bold text-emerald-300 mb-3">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {indiaLoc.state}
                  </span>
                  <h3 className="font-display text-xl font-extrabold">
                    Enquire for {indiaLoc.seoKeyword}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Residential • Commercial • Industrial AMC • Upfront pricing
                  </p>

                  <div className="mt-5 space-y-2.5 text-sm border-y border-white/10 py-4 text-slate-200">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gold-300 shrink-0" />
                      <span>
                        City: {indiaLoc.name}, {indiaLoc.state}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gold-300 shrink-0" />
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="hover:text-gold-300 transition-colors break-all"
                      >
                        {BUSINESS.email}
                      </a>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Star Pest Management! I would like to enquire about ${indiaLoc.seoKeyword}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp-btn py-3 font-display text-sm font-bold text-white shadow-md hover:-translate-y-0.5 transition-transform"
                    >
                      <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
                      WhatsApp for {indiaLoc.name}
                    </a>
                    <Link
                      href="/contact"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-btn btn-shimmer py-3 font-display text-sm font-bold text-navy-950 shadow-md"
                    >
                      Book Online Form
                    </Link>
                    <a
                      href={`tel:${BUSINESS.phone}`}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 py-3 font-display text-sm font-semibold text-white hover:bg-white hover:text-navy-900 transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      Call {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>
              </Reveal>

              <Link
                href="/locations"
                className="inline-flex items-center gap-2 font-display text-sm font-semibold text-navy-700 hover:text-gold-700 px-1"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to All Service Locations
              </Link>
            </aside>
          </div>
        </section>

        <section className="py-14 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200/80">
          <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-2">
                  Available in {indiaLoc.name}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                  {indiaLoc.seoKeyword}
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy-700 hover:text-gold-700"
              >
                View All 12 Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {coreServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="group flex flex-col rounded-2xl bg-white p-5 border border-slate-200 hover:border-gold-400 hover:shadow-lg transition-all"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700 group-hover:bg-navy-900 group-hover:text-gold-300 transition-colors mb-3">
                    <ServiceIcon name={svc.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-navy-900">
                    {svc.shortTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed flex-1">
                    {svc.summary}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 font-display text-xs font-bold text-navy-700 group-hover:text-gold-700">
                    View Service Page →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
            <CtaBanner
              title={`Need ${indiaLoc.seoKeyword}?`}
              whatsappText={`Hello Star Pest Management! I need ${indiaLoc.seoKeyword}.`}
            />
          </div>
        </section>
      </div>
    );
  }

  if (!loc) notFound();

  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow={`${loc.region} • ${loc.distanceFromOffice}`}
        title="Pest Control in"
        highlight={loc.name}
        description={loc.description}
        breadcrumbs={[
          { label: "Locations", href: "/locations" },
          { label: loc.name },
        ]}
      />

      {/* Main Details + Booking Card */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
          <div>
            <Reveal>
              <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-3">
                Local Rapid Response
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                {loc.headline}
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                {loc.description} Every service in{" "}
                <strong className="text-navy-900">{loc.name}</strong> is
                executed by our trained, uniformed technicians from our Kanuru,
                Vijayawada headquarters using CIBRC-approved, eco-safe
                formulations.
              </p>

              <h3 className="mt-8 font-display text-lg font-bold text-navy-900">
                Most Requested Treatments in {loc.name}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {loc.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700"
                  >
                    <Check className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 font-display text-lg font-bold text-navy-900">
                Nearby Colonies &amp; Landmarks Covered Around {loc.name}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {loc.nearbyPoints.map((pt) => (
                  <span
                    key={pt}
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 border border-navy-200 px-3.5 py-1.5 text-xs font-display font-semibold text-navy-800"
                  >
                    <MapPin className="h-3.5 w-3.5 text-gold-600" />
                    {pt}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Sticky Quick Dispatch Card */}
          <aside className="lg:sticky lg:top-[104px] space-y-5">
            <Reveal direction="right">
              <div className="rounded-3xl bg-navy-luxury text-white p-6 sm:p-7 border border-gold-400/30 shadow-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 px-3 py-1 font-display text-[11px] font-bold text-emerald-300 mb-3">
                  <Clock className="h-3.5 w-3.5" />
                  {loc.responseTime}
                </span>
                <h3 className="font-display text-xl font-extrabold">
                  Book Free Inspection in {loc.name}
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Zero inspection fee • Upfront pricing • Written warranty
                </p>

                <div className="mt-5 space-y-2.5 text-sm border-y border-white/10 py-4 text-slate-200">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-gold-300 shrink-0" />
                    <span>Distance: {loc.distanceFromOffice}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gold-300 shrink-0" />
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="hover:text-gold-300 transition-colors break-all"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Star Pest Management! I would like to book a free pest inspection in *${loc.name}*. Please share availability.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp-btn py-3 font-display text-sm font-bold text-white shadow-md hover:-translate-y-0.5 transition-transform"
                  >
                    <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
                    WhatsApp for {loc.name}
                  </a>
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-btn btn-shimmer py-3 font-display text-sm font-bold text-navy-950 shadow-md"
                  >
                    Book Online Form
                  </Link>
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 py-3 font-display text-sm font-semibold text-white hover:bg-white hover:text-navy-900 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Call {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>

            <Link
              href="/locations"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-navy-700 hover:text-gold-700 px-1"
            >
              <ArrowLeft className="h-4 w-4" />
              All Vijayawada &amp; Nearby Locations
            </Link>
          </aside>
        </div>
      </section>

      {/* Services Available in This Location */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200/80">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-2">
                Available in {loc.name}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                Services We Offer in {loc.name}
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy-700 hover:text-gold-700"
            >
              View All 12 Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group flex flex-col rounded-2xl bg-white p-5 border border-slate-200 hover:border-gold-400 hover:shadow-lg transition-all"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700 group-hover:bg-navy-900 group-hover:text-gold-300 transition-colors mb-3">
                  <ServiceIcon name={svc.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-navy-900">
                  {svc.shortTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed flex-1">
                  {svc.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 font-display text-xs font-bold text-navy-700 group-hover:text-gold-700">
                  View Service Page →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <CtaBanner
            title={`Need Fast Pest Control in ${loc.name}?`}
            whatsappText={`Hello Star Pest Management! I need urgent pest control in ${loc.name}.`}
          />
        </div>
      </section>
    </div>
  );
}
