export interface SectorItem {
  slug: "residential" | "commercial" | "industrial";
  title: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  chipText: string;
  ctaLabel: string;
  waMessage: string;
  tags: string[];
  checklist: string[];
  benefits: { title: string; detail: string }[];
  recommendedServices: string[];
}

export const SECTORS: SectorItem[] = [
  {
    slug: "residential",
    title: "Residential Pest Control",
    eyebrow: "Residential Pest Control",
    headline: "Keeping Your Family Home",
    highlight: "Healthy & Peaceful",
    subtitle: "Odorless, child- & pet-safe home protection across Vijayawada.",
    description:
      "Your home should be a sanctuary free from disease-carrying pests and structural termite damage. Star Pest Management delivers discreet, odorless, and eco-responsible treatments designed around busy family schedules — with minimal disruption.",
    image: "/images/residential-service.jpg",
    imageAlt: "Safe odorless residential kitchen pest control service in Vijayawada",
    chipText: "100% Child & Pet Friendly Home Care",
    ctaLabel: "Book Home Service",
    waMessage:
      "Hello Star Pest Management! I would like to book a Residential Pest Control Package in Vijayawada.",
    tags: [
      "Apartments & Flats",
      "Independent Houses",
      "Luxury Villas",
      "Gated Communities",
    ],
    checklist: [
      "Odorless kitchen cockroach gel",
      "Pre & post anti-termite warranty",
      "Bed bug & wood borer rescue",
      "Society mosquito fogging",
      "Ant, spider & lizard control",
      "Invisible balcony bird netting",
    ],
    benefits: [
      {
        title: "Zero Kitchen Disruption",
        detail:
          "Odorless gel baiting means no emptying utensils or vacating your flat for hours.",
      },
      {
        title: "Long-Term Wood Protection",
        detail:
          "Defend modular kitchens, wardrobes, and teakwood doors with warranted anti-termite barriers.",
      },
      {
        title: "Same-Day Kanuru Dispatch",
        detail:
          "Friendly uniformed technicians arrive on time across Vijayawada, Poranki, and Penamaluru.",
      },
    ],
    recommendedServices: [
      "anti-termite-control",
      "cockroach-control",
      "bed-bug-elimination",
      "general-pest-control",
    ],
  },
  {
    slug: "commercial",
    title: "Commercial Pest Control",
    eyebrow: "Commercial Pest Control",
    headline: "Discreet Protection That",
    highlight: "Safeguards Your Brand",
    subtitle: "FSSAI & hygiene audit-ready AMC solutions for modern businesses.",
    description:
      "A single pest sighting can hurt customer trust and fail hygiene inspections. Our customized Commercial Integrated Pest Management (IPM) and Annual Maintenance Contracts (AMC) run smoothly around your business hours with complete documentation.",
    image: "/images/commercial-service.jpg",
    imageAlt: "Commercial restaurant kitchen pest control hygiene inspection",
    chipText: "FSSAI & Hygiene Audit-Ready AMC",
    ctaLabel: "Request Commercial AMC",
    waMessage:
      "Hello Star Pest Management! I would like to request a Commercial Pest Control AMC quote in Vijayawada.",
    tags: [
      "Hotels & Resorts",
      "Restaurants & Cafés",
      "Hospitals & Clinics",
      "Offices & IT Parks",
      "Schools & Hostels",
      "Malls & Supermarkets",
    ],
    checklist: [
      "Flexible after-hours scheduling",
      "Digital service & trend reports",
      "Cockroach, fly & rodent control",
      "Zero-residue kitchen gel plans",
      "Hospital-grade sanitization",
      "Dedicated AMC account manager",
    ],
    benefits: [
      {
        title: "Zero Business Downtime",
        detail:
          "Scheduled early morning, late night, or weekend servicing tailored around peak hours.",
      },
      {
        title: "Audit Documentation Ready",
        detail:
          "Signed service cards, chemical safety sheets, and activity trend logs for FSSAI/hospital audits.",
      },
      {
        title: "Preventive Hygiene Focus",
        detail:
          "Proactive monitoring stops infestations before guests, patients, or inspectors ever notice.",
      },
    ],
    recommendedServices: [
      "cockroach-control",
      "house-fly-vector-control",
      "rodent-rat-management",
      "disinfection-sanitization",
    ],
  },
  {
    slug: "industrial",
    title: "Industrial Pest Control",
    eyebrow: "Industrial Pest Control",
    headline: "Heavy-Duty Defense For",
    highlight: "Factories & Warehouses",
    subtitle: "ISO, GMP & HACCP compliant perimeter protection for large operations.",
    description:
      "Large-scale storage and manufacturing operations require disciplined perimeter defense, bait-station mapping, and zero-downtime service. We protect raw materials, packaging, electrical systems, and finished inventory across industrial corridors.",
    image: "/images/industrial-service.jpg",
    imageAlt:
      "Industrial warehouse pest management technician inspecting rodent station",
    chipText: "ISO • GMP • HACCP Compliant Protocols",
    ctaLabel: "Get Industrial Proposal",
    waMessage:
      "Hello Star Pest Management! I would like an Industrial Pest Control Proposal for our facility in Vijayawada.",
    tags: [
      "Factories & Plants",
      "Warehouses & Godowns",
      "Food Processing Units",
      "Logistics Hubs",
      "Cold Storage",
    ],
    checklist: [
      "Numbered perimeter bait stations",
      "Anti-termite & bird shed netting",
      "Snake barrier & outdoor fogging",
      "Compliance-ready logbooks",
      "Safety-gear certified technicians",
      "Emergency rapid-response team",
    ],
    benefits: [
      {
        title: "Mapped Perimeter Control",
        detail:
          "Every outdoor bait box and indoor monitor is numbered, plotted, and tracked visit by visit.",
      },
      {
        title: "Inventory & Cable Protection",
        detail:
          "Stop costly rodent wire damage, carton chewing, and contamination in high-value godowns.",
      },
      {
        title: "PPE-Certified Field Teams",
        detail:
          "Trained specialists strictly following factory safety protocols, permits, and EHS guidelines.",
      },
    ],
    recommendedServices: [
      "rodent-rat-management",
      "anti-termite-control",
      "bird-netting-spikes",
      "snake-repellent-bee-removal",
    ],
  },
];

export function getSectorBySlug(slug: string): SectorItem | undefined {
  return SECTORS.find((s) => s.slug === slug);
}
