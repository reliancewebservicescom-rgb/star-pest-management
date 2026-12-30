import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "All 12 Pest Control Services in Vijayawada",
  description:
    "Explore Star Pest Management's 12 certified services: Anti-Termite, Odorless Cockroach Gel, Bed Bug, Rodent Control, Mosquito Fogging, Wood Borer, House Fly, Lizard Repellent, Disinfection, Bird Netting & Snake/Bee Removal.",
};

export default function ServicesPage() {
  return (
    <div className="animate-page-enter">
      <PageBanner
        eyebrow="Complete Service Catalog"
        title="12 Specialized"
        highlight="Pest Control Services"
        description="Search or filter our CIBRC-approved residential, commercial, industrial, and specialty pest management solutions tailored for Vijayawada properties."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy-50/60 to-white">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <ServiceCatalog showSearch />
        </div>
      </section>

      <section className="pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] md:pl-14 lg:pl-10">
          <Reveal>
            <CtaBanner
              title="Not Sure Which Treatment Fits Your Property?"
              description="Our technician will inspect your site for free and recommend the safest, most cost-effective treatment plan with upfront pricing."
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
