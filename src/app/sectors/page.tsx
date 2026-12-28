import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { SECTORS } from "@/data/sectors";
import { buildWhatsAppUrl } from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Pest Control Sectors — Residential, Commercial & Industrial",
  description:
    "Explore Star Pest Management's tailored Integrated Pest Management (IPM) programs for homes, apartments, restaurants, hospitals, offices, factories, and warehouses in Vijayawada.",
};

export default function SectorsOverviewPage() {
  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow="Specialized Sector Programs"
        title="Pest Control Tailored To"
        highlight="Every Environment"
        description="Whether protecting your family kitchen, maintaining FSSAI hygiene standards, or defending an industrial warehouse, we build precision IPM plans around your exact needs."
        breadcrumbs={[{ label: "Sectors" }]}
      />

      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10 space-y-20">
          {SECTORS.map((sector, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={sector.slug}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center"
              >
                <Reveal
                  direction={reverse ? "right" : "left"}
                  className={reverse ? "lg:order-2" : ""}
                >
                  <div className="relative rounded-3xl overflow-hidden shadow-[0_22px_50px_rgba(9,18,36,0.14)] aspect-[4/3] border-4 border-white">
                    <Image
                      src={sector.image}
                      alt={sector.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-navy-950/88 backdrop-blur px-4 py-1.5 text-xs font-display font-semibold text-gold-300 border border-gold-400/35">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {sector.chipText}
                    </span>
                  </div>
                </Reveal>

                <Reveal
                  direction={reverse ? "left" : "right"}
                  className={reverse ? "lg:order-1" : ""}
                >
                  <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
                    {sector.eyebrow}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900 leading-tight">
                    {sector.headline}{" "}
                    <span className="text-gradient-brand">
                      {sector.highlight}
                    </span>
                  </h2>
                  <p className="mt-3 text-slate-600 leading-relaxed">
                    {sector.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {sector.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-navy-50 border border-navy-100 px-3 py-1 text-xs font-display font-semibold text-navy-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                    {sector.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={`/sectors/${sector.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-navy-btn btn-shimmer px-6 py-3 font-display text-sm font-bold text-white shadow-md hover:-translate-y-0.5 transition-transform"
                    >
                      Explore Full Page
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(sector.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-navy-600 px-6 py-3 font-display text-sm font-semibold text-navy-800 hover:bg-navy-700 hover:text-white transition-colors"
                    >
                      {sector.ctaLabel}
                    </a>
                  </div>
                </Reveal>
              </div>
            );
          })}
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
