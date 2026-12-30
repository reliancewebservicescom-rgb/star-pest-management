import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import {
  BUSINESS,
  COMPLIANCE_TAGS,
  SERVICE_AREAS,
  STATS,
} from "@/data/site";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About Us — Trusted Pest Control Experts in Vijayawada",
  description:
    "Learn about Star Pest Management in Kanuru, Vijayawada — our Knight Against Pest mission, CIBRC-approved eco-safe formulations, trained specialists, and service coverage across Andhra Pradesh.",
};

export default function AboutPage() {
  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow="About Star Pest Management"
        title="Your Trusted Shield —"
        highlight="Knight Against Pest"
        description="Based in Kanuru, Vijayawada, we combine Integrated Pest Management science, government-approved formulations, and honest local service to protect homes, businesses, and industries."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Company Story */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal direction="left">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_55px_rgba(9,18,36,0.16)] aspect-[4/3] border-4 border-white">
                <Image
                  src="/images/about-team.jpg"
                  alt="Star Pest Management certified field team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-4 flex items-center gap-3 rounded-2xl bg-navy-900 text-white p-4 shadow-2xl border border-gold-400/40">
                <Image
                  src={BUSINESS.logo}
                  alt="Star Pest Management Crest"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full bg-white object-cover"
                />
                <div>
                  <strong className="block font-display text-sm font-bold text-gold-300">
                    Serving Vijayawada Daily
                  </strong>
                  <span className="text-xs text-slate-300">
                    7:00 AM – 9:00 PM • Same-Day Dispatch
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
              Our Story
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900 leading-tight">
              Built on Scientific Safety &amp;{" "}
              <span className="text-gradient-brand">Honest Local Care</span>
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Headquartered at 19-377, Sai Neelima Towers, Vinayak Nagar,
              Kanuru, Vijayawada, <strong>{BUSINESS.name}</strong> was founded
              with a straightforward mission: replace harsh, unreliable sprays
              with clean, targeted, and odorless pest control that truly keeps
              families, food, and property safe.
            </p>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Every engagement starts with a careful root-cause inspection, a
              clear written quotation with zero surprise fees, and CIBRC-approved
              treatments administered by uniformed, background-verified
              specialists.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {COMPLIANCE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 border border-navy-200 px-3.5 py-1.5 text-xs font-display font-bold text-navy-800"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-600" />
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-navy-btn btn-shimmer px-6 py-3 font-display text-sm font-bold text-white shadow-md hover:-translate-y-0.5 transition-transform"
              >
                Explore All 12 Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-navy-600 px-6 py-3 font-display text-sm font-semibold text-navy-800 hover:bg-navy-700 hover:text-white transition-colors"
              >
                Book Free Inspection
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 border-y border-slate-200/80">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center p-4">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals}
                className="block font-display text-3xl sm:text-4xl font-extrabold text-gradient-brand"
              />
              <span className="mt-1 block text-xs sm:text-sm font-medium text-slate-600">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
              What Drives Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Our Mission, Vision &amp;{" "}
              <span className="text-gradient-brand">Core Promises</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: "Our Mission",
                desc: "To safeguard every home, workplace, and industrial facility in Vijayawada using eco-responsible, odorless, and scientifically proven pest management backed by written warranties.",
              },
              {
                icon: Award,
                title: "Our Vision",
                desc: "To set the benchmark for transparency, safety compliance, and rapid doorstep care as Andhra Pradesh's most trusted Knight Against Pest.",
              },
              {
                icon: Users,
                title: "Our Promise",
                desc: "Courteous uniformed technicians, honest upfront estimates, minimal disruption to your daily routine, and dependable post-treatment follow-ups.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 80}>
                <div className="h-full rounded-3xl bg-white p-7 border border-slate-200 shadow-[0_10px_28px_rgba(9,18,36,0.06)] hover:border-gold-400 hover:-translate-y-1 transition-all">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-300 mb-5">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-900">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Areas + Specialist Image */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-navy-luxury text-white">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <Reveal direction="left">
            <span className="eyebrow-pill bg-gold-500/15 border border-gold-300/40 text-gold-300 mb-4">
              Local Coverage
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Fast Dispatch Across{" "}
              <span className="text-gold-300">Vijayawada &amp; Beyond</span>
            </h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              Our service fleet dispatches directly from Kanuru to reach homes,
              restaurants, apartments, schools, and factories promptly every day
              of the week.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-100"
                >
                  <MapPin className="h-3 w-3 text-gold-400" />
                  {area}
                </span>
              ))}
            </div>
            <ul className="mt-6 space-y-2 text-sm text-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Zero hidden inspection charges in Vijayawada limits
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Flexible evening &amp; weekend commercial slots
              </li>
            </ul>
          </Reveal>

          <Reveal direction="right">
            <div className="relative rounded-3xl overflow-hidden border border-gold-400/30 shadow-2xl aspect-[4/3]">
              <Image
                src="/images/star-specialist.jpg"
                alt="Star Pest Management field specialist"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>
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
