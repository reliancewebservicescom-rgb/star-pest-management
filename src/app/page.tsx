import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeIndianRupee,
  Check,
  Clock,
  FileCheck2,
  Leaf,
  MapPin,
  Shield,
  ShieldCheck,
  Star,
  UserCheck,
  Zap,
} from "lucide-react";
import {
  BUSINESS,
  COMPLIANCE_TAGS,
  MARQUEE_ITEMS,
  STATS,
} from "@/data/site";
import {
  EXTRA_NEARBY_AREAS,
  INDIA_LOCATIONS,
  INDIA_SERVICE_SEO,
  LOCATIONS,
  STATE_SERVICE_COVERAGE,
} from "@/data/locations";
import { SECTORS } from "@/data/sectors";
import { FAQS, PROCESS_STEPS, WHY_US_ITEMS } from "@/data/content";
import { HeroCarousel } from "@/components/HeroCarousel";
import { QuickQuoteBar } from "@/components/QuickQuoteBar";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

function WhyIcon({ name }: { name: string }) {
  const cls = "h-5 w-5 text-gold-300";
  switch (name) {
    case "shield-check":
      return <ShieldCheck className={cls} />;
    case "star":
      return <Star className={cls} />;
    case "leaf":
      return <Leaf className={cls} />;
    case "badge-indian-rupee":
      return <BadgeIndianRupee className={cls} />;
    case "file-check-2":
      return <FileCheck2 className={cls} />;
    default:
      return <Zap className={cls} />;
  }
}

export default function HomePage() {
  return (
    <div className="animate-page-enter">
      {/* 1. Hero Banner Carousel */}
      <HeroCarousel />

      {/* 2. Quick Free Inspection Bar */}
      <QuickQuoteBar />

      {/* 3. Animated Stats Strip */}
      <section aria-label="Company Highlights" className="pt-14 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 rounded-3xl bg-white border border-slate-200/90 shadow-[0_12px_36px_rgba(9,18,36,0.06)] overflow-hidden">
              {STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`p-6 sm:p-8 text-center relative ${
                    idx < 2 ? "border-b lg:border-b-0 border-slate-200/80" : ""
                  } ${
                    idx % 2 === 0 ? "border-r border-slate-200/80" : ""
                  } ${
                    idx === 1 ? "lg:border-r lg:border-slate-200/80" : ""
                  }`}
                >
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    className="block font-display text-3xl sm:text-4xl font-extrabold text-gradient-brand"
                  />
                  <span className="mt-1.5 block text-xs sm:text-sm font-medium text-slate-600">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Scrolling Trust Marquee */}
      <div className="marquee-wrapper relative bg-navy-900 py-3.5 overflow-hidden border-y border-gold-400/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-navy-900 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-navy-900 to-transparent z-10"
        />
        <div className="animate-marquee flex items-center">
          <div className="flex items-center gap-10 pr-10 shrink-0">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`primary-${item}`}
                className="inline-flex items-center gap-3 font-display text-xs sm:text-sm font-semibold tracking-wide text-gold-200 whitespace-nowrap"
              >
                <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400 shrink-0" />
                {item}
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="flex items-center gap-10 pr-10 shrink-0"
          >
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`dup-${item}`}
                className="inline-flex items-center gap-3 font-display text-xs sm:text-sm font-semibold tracking-wide text-gold-200 whitespace-nowrap"
              >
                <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400 shrink-0" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 5. About Preview */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal direction="left" className="relative pb-2 sm:pb-6">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-5 -left-5 h-28 w-28 rounded-3xl bg-gold-100 border border-gold-300/60"
            />
            <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_55px_rgba(9,18,36,0.16)] border-4 border-white aspect-[4/3]">
              <Image
                src="/images/about-team.jpg"
                alt="Star Pest Management certified pest control specialists team"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
            <div className="relative z-10 mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:-right-4 flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-[0_18px_40px_rgba(9,18,36,0.14)] border border-gold-200 animate-float-slow max-w-fit">
              <Image
                src={BUSINESS.logo}
                alt="Star Pest Control Seal"
                width={50}
                height={50}
                className="h-12 w-12 rounded-full object-cover border border-gold-300 bg-white shrink-0"
              />
              <div>
                <strong className="block font-display text-sm font-extrabold text-navy-900 leading-tight">
                  {BUSINESS.name}
                </strong>
                <span className="font-crest text-[10px] font-bold tracking-[0.14em] text-gold-600 uppercase">
                  {BUSINESS.tagline}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
              About Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900 leading-[1.15]">
              Vijayawada&apos;s Trusted Shield Against{" "}
              <span className="text-gradient-brand">Every Pest Challenge</span>
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Headquartered at Kanuru, Vijayawada,{" "}
              <strong className="text-navy-900">{BUSINESS.name}</strong> stands
              true to our emblem — <em>{BUSINESS.tagline}</em>. We deliver
              scientific Integrated Pest Management (IPM) solutions built to
              protect homes, hospitality venues, offices, hospitals, warehouses,
              and manufacturing facilities.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Shield,
                  title: "Eco-Safe Chemicals",
                  desc: "CIBRC & WHO-approved low-odor formulations safe for kids and pets.",
                },
                {
                  icon: UserCheck,
                  title: "Trained Specialists",
                  desc: "Uniformed, background-verified technicians with modern tools.",
                },
                {
                  icon: FileCheck2,
                  title: "Written Warranty",
                  desc: "Documented treatment reports and scheduled follow-up support.",
                },
                {
                  icon: Clock,
                  title: "Fast Local Response",
                  desc: "Same-day inspections across Kanuru, Vijayawada & nearby towns.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 border border-slate-200/70 hover:border-gold-400/60 hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                    <pillar.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-navy-900">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-navy-btn btn-shimmer px-6 py-3 font-display text-sm font-bold text-white shadow-md hover:-translate-y-0.5 transition-transform"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-navy-600 px-6 py-3 font-display text-sm font-semibold text-navy-800 hover:bg-navy-700 hover:text-white transition-colors"
              >
                Speak to an Expert
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Featured Pest Control Services */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy-50/70 to-white">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
              Our Pest Control Services
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900 leading-tight">
              Complete{" "}
              <span className="text-gradient-brand">
                Pest Management Solutions
              </span>{" "}
              Under One Roof
            </h2>
            <p className="mt-3 text-slate-600">
              Filter by property type, open a quick preview, or visit any
              dedicated service page for full treatment scope and warranty
              details.
            </p>
          </Reveal>

          <ServiceCatalog limit={6} />

          <Reveal className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-gold-btn btn-shimmer px-7 py-3.5 font-display text-sm sm:text-base font-bold text-navy-950 shadow-[0_12px_28px_rgba(197,168,60,0.34)] hover:-translate-y-0.5 transition-transform"
            >
              Explore All 12 Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 7. Sectors Showcase (Residential / Commercial / Industrial) */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
              Industries &amp; Sectors
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Tailored Protection For{" "}
              <span className="text-gradient-brand">Every Property Type</span>
            </h2>
            <p className="mt-3 text-slate-600">
              Explore specialized Integrated Pest Management programs built for
              homes, businesses, and industrial operations.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {SECTORS.map((sector, idx) => (
              <Reveal key={sector.slug} delay={idx * 90}>
                <article className="group h-full flex flex-col rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-[0_10px_30px_rgba(9,18,36,0.06)] hover:shadow-[0_22px_50px_rgba(9,18,36,0.14)] hover:-translate-y-1.5 transition-all duration-300">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={sector.image}
                      alt={sector.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 backdrop-blur px-3 py-1 text-[11px] font-display font-semibold text-gold-300 border border-gold-400/35">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {sector.chipText}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-extrabold text-navy-900">
                      {sector.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {sector.subtitle}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-[13.5px] text-slate-700 flex-1">
                      {sector.checklist.slice(0, 4).map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/sectors/${sector.slug}`}
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-navy-50 text-navy-800 border border-navy-200 px-5 py-2.5 font-display text-sm font-bold group-hover:bg-navy-btn group-hover:text-white group-hover:border-transparent transition-all"
                    >
                      Explore {sector.slug.charAt(0).toUpperCase() + sector.slug.slice(1)}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose Us (Luxury Navy Band) */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-navy-luxury text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid-light opacity-35"
        />
        <div className="relative mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow-pill bg-gold-500/15 border border-gold-300/40 text-gold-300 mb-4">
              Why Choose Us?
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              The <span className="text-gold-300">Star Standard</span> in Safe
              Pest Management
            </h2>
            <p className="mt-3 text-slate-300">
              Combining scientific precision, certified safety protocols, and
              honest local service to give homes and businesses lasting peace of
              mind.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-8 items-start">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_US_ITEMS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 60}>
                  <div className="h-full rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 p-6 hover:bg-white/[0.1] hover:border-gold-400/50 transition-all duration-300">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 border border-gold-400/35 mb-4">
                      <WhyIcon name={item.icon} />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal direction="right">
              <div className="rounded-3xl overflow-hidden bg-white/[0.06] border border-gold-400/30 shadow-2xl">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/star-specialist.jpg"
                    alt="Star Pest Management certified specialist with precision inspection kit"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Precision Detection. Lasting Relief.
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    We don&apos;t mask symptoms — our inspectors locate hidden
                    colonies, moisture trails, and entry points so your property
                    stays protected long after treatment day.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {COMPLIANCE_TAGS.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gold-500/15 border border-gold-300/35 px-3 py-1 text-[11px] font-display font-semibold text-gold-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold-btn btn-shimmer py-3 font-display text-sm font-bold text-navy-950 shadow-lg hover:-translate-y-0.5 transition-transform"
                  >
                    Book Your Free Site Inspection
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. 4-Step Work Process */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 bg-dot-grid">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
              Our Work Process
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Simple, Scientific{" "}
              <span className="text-gradient-brand">4-Step Protection</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 80}>
                <div className="h-full rounded-2xl bg-white p-6 border border-slate-200 shadow-[0_8px_24px_rgba(9,18,36,0.05)] hover:shadow-xl hover:border-gold-400 hover:-translate-y-1 transition-all duration-300 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-300 font-display text-xl font-extrabold shadow-lg ring-4 ring-gold-100">
                    {step.num}
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <Link
              href="/process"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-navy-800 hover:text-gold-700 transition-colors"
            >
              See full safety &amp; IPM methodology
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 10. Direct Google Reviews */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
              Google Customer Reviews
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Trusted by{" "}
              <span className="text-gradient-brand">
                Homeowners &amp; Businesses
              </span>
            </h2>
            <p className="mt-2.5 text-slate-600 text-sm sm:text-base">
              Verified local feedback from Kanuru, Benz Circle, Poranki,
              Penamaluru, and Autonagar — view our live Google listing or leave
              your review directly.
            </p>
          </Reveal>

          <Reveal>
            <GoogleReviewsSection limit={3} compact />
          </Reveal>

          <Reveal className="mt-10 text-center">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-navy-600 px-6 py-2.5 font-display text-sm font-semibold text-navy-800 hover:bg-navy-700 hover:text-white transition-colors"
            >
              Read All Google Reviews &amp; FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 11. Vijayawada & Nearby Locations Pest Control */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-3">
                Vijayawada &amp; Nearby Locations
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
                Pest Control Across{" "}
                <span className="text-gradient-brand">
                  Vijayawada &amp; Surrounding Towns
                </span>
              </h2>
              <p className="mt-2.5 text-slate-600 text-sm sm:text-base">
                Same-day dispatch from our Kanuru office across all major
                Vijayawada neighborhoods and nearby Andhra Pradesh hubs.
              </p>
            </div>
            <Link
              href="/locations"
              className="inline-flex items-center gap-2 rounded-full bg-navy-btn btn-shimmer px-5 py-2.5 font-display text-sm font-bold text-white shadow-md shrink-0 w-fit hover:-translate-y-0.5 transition-transform"
            >
              Explore All Locations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {LOCATIONS.map((loc, idx) => (
              <Reveal key={loc.slug} delay={Math.min(idx, 5) * 45}>
                <Link
                  href={`/locations/${loc.slug}`}
                  className="group flex items-start gap-3 rounded-2xl bg-slate-50/80 border border-slate-200 p-4 hover:bg-white hover:border-gold-400 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-300 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <strong className="block font-display text-sm font-bold text-navy-900 truncate">
                      {loc.name}
                    </strong>
                    <span className="block text-[11px] text-slate-500 truncate">
                      {loc.responseTime}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-navy-50/80 border border-navy-100 p-4">
              <span className="font-display text-xs font-bold uppercase tracking-wider text-navy-800 mr-1">
                Also Serving:
              </span>
              {EXTRA_NEARBY_AREAS.map((area) => (
                <Link
                  key={area}
                  href="/locations"
                  className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:border-navy-600 hover:text-navy-900 transition-colors"
                >
                  {area}
                </Link>
              ))}
            </div>
          </Reveal>

          {/* Our Locations & Service Locations Across India */}
          <Reveal className="mt-12">
            <div className="rounded-3xl bg-navy-luxury text-white p-6 sm:p-8 lg:p-10 border border-gold-400/25 shadow-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
                <div className="max-w-2xl">
                  <span className="eyebrow-pill bg-gold-500/15 border border-gold-300/40 text-gold-300 mb-3">
                    Our Locations • Service Locations
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    {INDIA_SERVICE_SEO.heading}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {INDIA_SERVICE_SEO.paragraphs[0]}
                  </p>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {INDIA_SERVICE_SEO.paragraphs[1]}
                  </p>
                </div>
                <Link
                  href="/locations#our-locations"
                  className="inline-flex items-center gap-2 rounded-full bg-gold-btn btn-shimmer px-5 py-2.5 font-display text-xs sm:text-sm font-bold text-navy-950 shrink-0 w-fit hover:-translate-y-0.5 transition-transform"
                >
                  View All Locations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
                {INDIA_LOCATIONS.map((loc, idx) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="group flex items-center gap-3 rounded-2xl bg-white/[0.07] border border-white/15 px-4 py-3 hover:bg-white/[0.12] hover:border-gold-400/60 transition-all"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold-500/20 border border-gold-300/35 font-display text-xs font-extrabold text-gold-300">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <strong className="block font-display text-sm font-bold text-white truncate">
                        {loc.name}
                      </strong>
                      <span className="block text-[11px] text-gold-200/90 truncate">
                        {loc.seoKeyword}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4">
                {STATE_SERVICE_COVERAGE.map((stateItem) => (
                  <div
                    key={stateItem.slug}
                    className="flex items-start gap-3 rounded-2xl bg-white/[0.05] border border-white/10 p-4"
                  >
                    <MapPin className="h-5 w-5 text-gold-300 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-display text-sm font-bold text-white">
                        {stateItem.name}{" "}
                        <span className="font-semibold text-gold-300">
                          — {stateItem.seoKeyword}
                        </span>
                      </strong>
                      <span className="mt-1 block text-xs text-slate-300 leading-relaxed">
                        {stateItem.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-300">
                We provide services across all districts and major cities in{" "}
                <strong className="text-gold-300">
                  Andhra Pradesh and Telangana
                </strong>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 12. CTA Banner & FAQ Preview */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-navy-50/50 to-white">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal>
            <CtaBanner />
          </Reveal>

          <div className="mt-20">
            <Reveal className="text-center max-w-2xl mx-auto mb-10">
              <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
                Frequently Asked Questions
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
                Quick Answers Before You{" "}
                <span className="text-gradient-brand">Book a Visit</span>
              </h2>
            </Reveal>

            <Reveal>
              <FaqAccordion items={FAQS.slice(0, 4)} />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
