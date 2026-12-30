import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeIndianRupee,
  FileCheck2,
  Leaf,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react";
import { COMPLIANCE_TAGS } from "@/data/site";
import { PROCESS_STEPS, WHY_US_ITEMS } from "@/data/content";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Our Process & Why Choose Us",
  description:
    "Discover Star Pest Management's scientific 4-step Integrated Pest Management (IPM) workflow, CIBRC safety standards, written warranties, and why Vijayawada homeowners and businesses trust us.",
};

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

export default function ProcessPage() {
  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow="IPM Methodology & Standards"
        title="Our Work Process &"
        highlight="The Star Standard"
        description="A transparent, scientific 4-step workflow designed to locate hidden pests, apply eco-safe treatments cleanly, and keep your property protected year-round."
        breadcrumbs={[{ label: "Process & Why Us" }]}
      />

      {/* 4-Step Timeline */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-slate-50 bg-dot-grid">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
              How We Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Simple, Scientific{" "}
              <span className="text-gradient-brand">4-Step Protection</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 80}>
                <div className="h-full rounded-3xl bg-white p-7 border border-slate-200 shadow-[0_10px_28px_rgba(9,18,36,0.06)] hover:border-gold-400 hover:-translate-y-1 transition-all text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-gold-300 font-display text-2xl font-extrabold shadow-lg ring-4 ring-gold-100">
                    {step.num}
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Luxury Navy Section */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-navy-luxury text-white">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow-pill bg-gold-500/15 border border-gold-300/40 text-gold-300 mb-4">
              Why Choose Us?
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Why Vijayawada Trusts{" "}
              <span className="text-gold-300">Star Pest Management</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-8 items-start">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_US_ITEMS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 60}>
                  <div className="h-full rounded-2xl bg-white/[0.06] border border-white/10 p-6 hover:bg-white/[0.1] hover:border-gold-400/50 transition-all">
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
                    alt="Certified specialist inspecting property"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Eco-Safe. Documented. Guaranteed.
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    Every chemical is CIBRC-approved and applied strictly at
                    label-recommended dosages by trained specialists wearing
                    safety gear.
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
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-btn btn-shimmer py-3 font-display text-sm font-bold text-navy-950"
                  >
                    Schedule Free Inspection
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal>
            <CtaBanner />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
