import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone, ShieldCheck } from "lucide-react";
import { SECTORS, getSectorBySlug } from "@/data/sectors";
import { SERVICES } from "@/data/services";
import { BUSINESS, buildWhatsAppUrl } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { SocialBrandIcon } from "@/components/SocialIcons";
import { CtaBanner } from "@/components/CtaBanner";

export function generateStaticParams() {
  return SECTORS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);
  if (!sector) return {};
  return {
    title: `${sector.title} in Vijayawada`,
    description: `${sector.description} Contact Star Pest Management at +91 94901 43000.`,
  };
}

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);
  if (!sector) notFound();

  const recommended = SERVICES.filter((svc) =>
    sector.recommendedServices.includes(svc.slug)
  );

  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow={sector.eyebrow}
        title={sector.headline}
        highlight={sector.highlight}
        description={sector.subtitle}
        breadcrumbs={[
          { label: "Sectors", href: "/sectors" },
          { label: sector.title },
        ]}
      />

      {/* Sector Overview */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal direction="left">
            <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_55px_rgba(9,18,36,0.16)] aspect-[4/3] border-4 border-white">
              <Image
                src={sector.image}
                alt={sector.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-navy-950/90 px-4 py-1.5 text-xs font-display font-semibold text-gold-300 border border-gold-400/35 backdrop-blur">
                <ShieldCheck className="h-3.5 w-3.5" />
                {sector.chipText}
              </span>
            </div>
          </Reveal>

          <Reveal direction="right">
            <h2 className="font-display text-3xl font-extrabold text-navy-900">
              Comprehensive {sector.title}
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              {sector.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {sector.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-navy-50 border border-navy-200 px-3.5 py-1.5 text-xs font-display font-bold text-navy-800"
                >
                  {tag}
                </span>
              ))}
            </div>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
              {sector.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(sector.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp-btn px-6 py-3 font-display text-sm font-bold text-white shadow-md hover:-translate-y-0.5 transition-transform"
              >
                <SocialBrandIcon id="whatsapp" className="h-4 w-4" />
                {sector.ctaLabel}
              </a>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-navy-600 px-6 py-3 font-display text-sm font-semibold text-navy-800 hover:bg-navy-700 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-navy-luxury text-white">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sector.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 80}>
                <div className="h-full rounded-2xl bg-white/[0.06] border border-white/15 p-6 hover:border-gold-400/50 transition-colors">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500/20 text-gold-300 font-display text-sm font-extrabold mb-4">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {b.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Services */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-3">
                Recommended Solutions
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                Most Popular For {sector.title}
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy-700 hover:text-gold-700"
            >
              View All 12 Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommended.map((svc, idx) => (
              <Reveal key={svc.slug} delay={idx * 60}>
                <Link
                  href={`/services/${svc.slug}`}
                  className="group h-full flex flex-col rounded-2xl bg-white p-5 border border-slate-200 shadow-xs hover:shadow-lg hover:border-gold-400 hover:-translate-y-1 transition-all"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700 group-hover:bg-navy-900 group-hover:text-gold-300 transition-colors mb-4">
                    <ServiceIcon name={svc.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-navy-900">
                    {svc.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed flex-1">
                    {svc.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 font-display text-xs font-bold text-navy-700 group-hover:text-gold-700">
                    View Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <CtaBanner whatsappText={sector.waMessage} />
        </div>
      </section>
    </div>
  );
}
