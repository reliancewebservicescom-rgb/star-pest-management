import type { Metadata } from "next";
import { FAQS } from "@/data/content";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Google Reviews & FAQs",
  description:
    "Read Star Pest Management's Google Reviews from homeowners, restaurants, clinics, and warehouse managers in Kanuru & Vijayawada, leave a direct Google review, and browse FAQs.",
};

export default function ReviewsPage() {
  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow="Direct Google Reviews & Help"
        title="Google Reviews &"
        highlight="Frequently Asked Questions"
        description="See what customers in Kanuru, Benz Circle, Poranki, and Autonagar say on Google — view our profile directly or share your own experience."
        breadcrumbs={[{ label: "Google Reviews & FAQ" }]}
      />

      {/* Direct Google Reviews Section */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-slate-50/70">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <GoogleReviewsSection />
        </div>
      </section>

      {/* Categorized FAQ Section */}
      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow-pill bg-gold-100 border border-gold-400/40 text-gold-700 mb-4">
              Got Questions?
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Frequently Asked{" "}
              <span className="text-gradient-brand">Questions</span>
            </h2>
            <p className="mt-2.5 text-slate-600">
              Filter by topic to quickly find answers about safety, booking,
              AMC contracts, and Vijayawada service areas.
            </p>
          </Reveal>

          <FaqAccordion items={FAQS} showCategories />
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
