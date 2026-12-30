import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS, GOOGLE_REVIEWS_CONFIG, buildWhatsAppUrl } from "@/data/site";
import {
  SERVICES,
  getRelatedServices,
  getServiceBySlug,
} from "@/data/services";
import { PageBanner } from "@/components/PageBanner";
import { ServiceIcon } from "@/components/ServiceIcon";
import { SocialBrandIcon } from "@/components/SocialIcons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";
import type { FaqItem } from "@/data/content";

export function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} in Vijayawada`,
    description: `${service.description} Book a free inspection with Star Pest Management in Kanuru, Vijayawada. Call +91 94901 43000.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = getRelatedServices(slug, 3);
  const currentIdx = SERVICES.findIndex((s) => s.slug === slug);
  const prevService =
    SERVICES[(currentIdx - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(currentIdx + 1) % SERVICES.length];

  const serviceFaqs: FaqItem[] = [
    {
      category: "Safety",
      question: `Is ${service.shortTitle} safe for children, elders, and pets?`,
      answer: service.safetyNote,
    },
    {
      category: "Booking",
      question: `How long does ${service.shortTitle} typically take?`,
      answer: `Typical service duration is ${service.duration}. Our technician will confirm exact timing during your free site inspection.`,
    },
    {
      category: "AMC",
      question: `Does ${service.shortTitle} include a warranty or AMC option?`,
      answer: `Yes! This service covers: ${service.warranty}. Ask us about discounted quarterly or annual plans.`,
    },
    {
      category: "Service Areas",
      question: `Where is ${service.shortTitle} available?`,
      answer: `Available with same-day dispatch across Kanuru, Vinayak Nagar, Poranki, Penamaluru, Benz Circle, Patamata, Autonagar, Gannavaram, Mangalagiri, and Vijayawada.`,
    },
  ];

  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow={service.sectorLabel}
        title={service.shortTitle}
        highlight="in Vijayawada"
        description={service.summary}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      />

      {/* Main Content */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10 grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-12 items-start">
          {/* Left Narrative */}
          <div>
            <Reveal>
              <div className="relative rounded-3xl overflow-hidden shadow-[0_22px_50px_rgba(9,18,36,0.14)] aspect-[16/9] border-4 border-white mb-8">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-top"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 backdrop-blur px-3.5 py-1.5 font-display text-xs font-bold text-gold-300 border border-gold-400/40">
                  <ServiceIcon name={service.icon} className="h-3.5 w-3.5" />
                  {service.tag}
                </span>
              </div>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                About {service.title}
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed text-[15.5px]">
                {service.description}
              </p>

              <h3 className="mt-9 font-display text-xl font-bold text-navy-900">
                What&apos;s Included in This Treatment
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3">
                {service.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3 rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-sm sm:text-[15px] text-slate-700"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mt-0.5">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Treatment Steps */}
            <Reveal className="mt-12">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900 mb-5">
                How We Execute This Service
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.steps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="rounded-2xl bg-white p-5 border border-slate-200 shadow-xs hover:border-gold-400 transition-colors"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-gold-300 font-display text-xs font-extrabold mb-3">
                      0{idx + 1}
                    </span>
                    <h4 className="font-display text-base font-bold text-navy-900">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Sticky Booking Sidebar */}
          <aside className="lg:sticky lg:top-[104px] space-y-5">
            <Reveal direction="right">
              <div className="rounded-3xl bg-navy-luxury text-white p-6 sm:p-7 border border-gold-400/30 shadow-2xl">
                <span className="inline-block rounded-full bg-gold-500/20 border border-gold-300/40 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-gold-200 mb-3">
                  Free Site Inspection
                </span>
                <h3 className="font-display text-xl font-extrabold leading-snug">
                  Book {service.shortTitle}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Same-day dispatch across Kanuru &amp; Vijayawada with
                  transparent upfront pricing.
                </p>

                <div className="mt-5 space-y-3 text-sm border-y border-white/10 py-4">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="h-4.5 w-4.5 text-gold-300 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                        Warranty / Plan
                      </span>
                      <span className="font-medium text-white">
                        {service.warranty}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="h-4.5 w-4.5 text-gold-300 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                        Typical Duration
                      </span>
                      <span className="font-medium text-white">
                        {service.duration}
                      </span>
                    </div>
                  </div>
                  <a
                    href={GOOGLE_REVIEWS_CONFIG.mapsReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl bg-white/[0.08] border border-white/15 px-3 py-2 text-xs hover:border-gold-400/50 transition-colors"
                  >
                    <span className="text-amber-400 font-bold">
                      ★★★★★ {GOOGLE_REVIEWS_CONFIG.rating.toFixed(1)}/5
                    </span>
                    <span className="text-slate-200 underline underline-offset-2">
                      Google Reviews →
                    </span>
                  </a>
                </div>

                <div className="mt-5 space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Star Pest Management! I would like a free inspection and quote for *${service.title}* in Vijayawada.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp-btn py-3 font-display text-sm font-bold text-white shadow-md hover:-translate-y-0.5 transition-transform"
                  >
                    <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
                    Get WhatsApp Quote
                  </a>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-btn btn-shimmer py-3 font-display text-sm font-bold text-navy-950 shadow-md hover:-translate-y-0.5 transition-transform"
                  >
                    Book Inspection Form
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

            <Reveal direction="right" delay={80}>
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 text-sm">
                <h4 className="font-display font-bold text-navy-900 mb-1.5">
                  Safety Assurance
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  {service.safetyNote}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-200">
                  <strong className="font-display text-navy-900">
                    Ideal For:
                  </strong>{" "}
                  <span className="text-slate-600">{service.idealFor}</span>
                </div>
              </div>
            </Reveal>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-navy-700 hover:text-gold-700 transition-colors px-1"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all 12 services
            </Link>
          </aside>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-8">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-3">
              Service FAQ
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
              Questions About {service.shortTitle}
            </h2>
          </Reveal>
          <FaqAccordion items={serviceFaqs} />
        </div>
      </section>

      {/* Previous / Next Individual Service Navigation */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-navy-50/70 border-t border-slate-200/80">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href={`/services/${prevService.slug}`}
              className="group flex items-center gap-3 rounded-2xl bg-white p-4 border border-slate-200 hover:border-gold-400 hover:shadow-md transition-all"
            >
              <ArrowLeft className="h-5 w-5 text-navy-700 shrink-0 group-hover:-translate-x-1 transition-transform" />
              <div className="min-w-0">
                <span className="block text-[11px] font-display font-bold uppercase tracking-wider text-slate-400">
                  Previous Service
                </span>
                <span className="block font-display text-sm sm:text-base font-bold text-navy-900 truncate">
                  {prevService.shortTitle}
                </span>
              </div>
            </Link>
            <Link
              href={`/services/${nextService.slug}`}
              className="group flex items-center justify-end gap-3 rounded-2xl bg-white p-4 border border-slate-200 hover:border-gold-400 hover:shadow-md transition-all text-right"
            >
              <div className="min-w-0">
                <span className="block text-[11px] font-display font-bold uppercase tracking-wider text-slate-400">
                  Next Service
                </span>
                <span className="block font-display text-sm sm:text-base font-bold text-navy-900 truncate">
                  {nextService.shortTitle}
                </span>
              </div>
              <ArrowRight className="h-5 w-5 text-navy-700 shrink-0 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="mt-6">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 text-center">
              All 12 Individual Service Pages
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SERVICES.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className={`rounded-full px-3.5 py-1.5 font-display text-xs font-semibold transition-all ${
                    item.slug === slug
                      ? "bg-navy-900 text-gold-300 shadow-sm"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-navy-600 hover:text-navy-900"
                  }`}
                >
                  {item.shortTitle}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200/80">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-2">
                Related Services
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                You May Also Need
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy-700 hover:text-gold-700"
            >
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group flex flex-col rounded-2xl bg-white p-6 border border-slate-200 shadow-xs hover:shadow-lg hover:border-gold-400 hover:-translate-y-1 transition-all"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700 group-hover:bg-navy-900 group-hover:text-gold-300 transition-colors mb-4">
                  <ServiceIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  {item.shortTitle}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {item.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 font-display text-sm font-bold text-navy-700 group-hover:text-gold-700">
                  Explore Details
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <CtaBanner />
        </div>
      </section>
    </div>
  );
}
