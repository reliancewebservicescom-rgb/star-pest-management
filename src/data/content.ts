export const WHY_US_ITEMS = [
  {
    icon: "shield-check",
    title: "Govt.-Approved Chemicals",
    description:
      "We strictly use CIBRC-registered, eco-safe public health formulations with minimal environmental impact.",
  },
  {
    icon: "star",
    title: "Certified Uniformed Team",
    description:
      "Skilled technicians trained in modern IPM, safety gear, and courteous doorstep execution.",
  },
  {
    icon: "leaf",
    title: "Odorless & Family-Safe",
    description:
      "Modern gel and zero-residue indoor treatments let you stay comfortable without harsh chemical odors.",
  },
  {
    icon: "badge-indian-rupee",
    title: "Transparent Upfront Pricing",
    description:
      "Written inspection scope and fixed quotes shared before work begins — zero surprise fees.",
  },
  {
    icon: "file-check-2",
    title: "Written Service Warranties",
    description:
      "Peace-of-mind warranties and scheduled AMC reminders backed by responsive follow-up visits.",
  },
  {
    icon: "zap",
    title: "Same-Day Local Dispatch",
    description:
      "Rapid service across Kanuru, Vijayawada, Benz Circle, Poranki, Gannavaram & Mangalagiri.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Free Site Inspection",
    description:
      "Our expert visits your property to identify pest species, nesting hotspots, moisture sources, and entry gaps.",
  },
  {
    num: "02",
    title: "Custom Plan & Quote",
    description:
      "We recommend the safest, most effective treatment method with clear upfront pricing and zero hidden charges.",
  },
  {
    num: "03",
    title: "Safe Scientific Execution",
    description:
      "Uniformed specialists apply precision, eco-approved gel, spray, fogging, or barrier systems cleanly and promptly.",
  },
  {
    num: "04",
    title: "Follow-Up & Warranty",
    description:
      "We share preventive tips, written warranty details, and scheduled follow-ups to ensure lasting pest-free comfort.",
  },
] as const;

export const REVIEWS = [
  {
    initials: "RK",
    name: "Ramesh Kumar",
    role: "Homeowner",
    location: "Vinayak Nagar, Kanuru",
    service: "Anti-Termite Control",
    rating: 5,
    quote:
      "We noticed termites behind our modular wardrobe in Kanuru. Star Pest Management inspected thoroughly the same day, did neat drill-fill-seal work with zero strong smell, and gave a clear written warranty. Very professional team!",
  },
  {
    initials: "PL",
    name: "Padma Lakshmi",
    role: "Restaurant Owner",
    location: "Benz Circle, Vijayawada",
    service: "Commercial AMC",
    rating: 5,
    quote:
      "Their odorless cockroach gel service transformed our restaurant kitchen near Benz Circle. The technicians come right on time after closing hours, maintain clean documentation, and keep us completely audit-ready.",
  },
  {
    initials: "SV",
    name: "Srinivasa Rao V.",
    role: "Operations Manager",
    location: "Autonagar, Vijayawada",
    service: "Industrial Rodent AMC",
    rating: 5,
    quote:
      "We engaged Star Pest Management for our warehouse rodent AMC and perimeter mosquito control. Every bait station is properly numbered and logged. Dependable service, fair pricing, and immediate WhatsApp response.",
  },
  {
    initials: "AN",
    name: "Anitha Naidu",
    role: "Apartment Secretary",
    location: "Poranki, Vijayawada",
    service: "Mosquito Fogging",
    rating: 5,
    quote:
      "Our gated community booked Star Pest Management for fortnightly mosquito fogging and larvicidal care during monsoon. Mosquito activity dropped drastically within the first week and residents are very happy.",
  },
  {
    initials: "KR",
    name: "Karthik Reddy",
    role: "Villa Owner",
    location: "Penamaluru, Vijayawada",
    service: "Bird Netting & Spikes",
    rating: 5,
    quote:
      "Super neat balcony bird netting installation! The HDPE net is nearly invisible, strong, and stopped pigeon mess completely. They cleaned the balcony edges and completed everything in just three hours.",
  },
  {
    initials: "DM",
    name: "Dr. Madhavi Devi",
    role: "Clinic Director",
    location: "Patamata, Vijayawada",
    service: "Disinfection & GPC",
    rating: 5,
    quote:
      "Punctual, courteous, and hygienic. Their ULV sanitization and quarterly general pest control give our clinic staff and patients total peace of mind without any harsh chemical smell.",
  },
] as const;

export interface FaqItem {
  category: "Safety" | "Booking" | "AMC" | "Service Areas";
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    category: "Safety",
    question:
      "Are your pest control chemicals safe for children, elders, and pets?",
    answer:
      "Yes. We use government-approved (CIBRC), low-odor, and eco-responsible formulations. For kitchen cockroach treatments, our gel baits are odorless and applied discreetly inside crevices so your family stays completely safe.",
  },
  {
    category: "Safety",
    question: "Do I need to vacate my home or empty kitchen cabinets?",
    answer:
      "For odorless cockroach gel and general pest maintenance, you do not need to vacate or empty utensils. For intensive treatments like bed bugs or post-construction termite drilling, our technician will guide you on simple preparation and safe re-entry timing.",
  },
  {
    category: "AMC",
    question:
      "Do you offer Annual Maintenance Contracts (AMC) for offices & apartments?",
    answer:
      "Absolutely! We provide customized quarterly, bi-monthly, and monthly AMCs for residential apartments, hotels, restaurants, hospitals, offices, schools, and industrial warehouses complete with service logs and compliance reports.",
  },
  {
    category: "Service Areas",
    question:
      "Which areas around Vijayawada does Star Pest Management serve?",
    answer:
      "We are based in Kanuru, Vijayawada and offer rapid service across Vinayak Nagar, Poranki, Penamaluru, Benz Circle, Patamata, Autonagar, Governorpet, Suryaraopet, Bhavanipuram, Gannavaram, Mangalagiri, Tadepalli, and nearby towns in Andhra Pradesh.",
  },
  {
    category: "Booking",
    question: "Is the initial site inspection really free of charge?",
    answer:
      "Yes, we provide a 100% free on-site inspection and written estimate across Vijayawada with zero obligation or hidden call-out fees.",
  },
  {
    category: "Booking",
    question: "How quickly can your team visit my property?",
    answer:
      "We offer same-day dispatch across Kanuru and Vijayawada for urgent enquiries booked before afternoon. Evening and weekend appointments are also available for working families and commercial kitchens.",
  },
  {
    category: "AMC",
    question: "Do anti-termite treatments come with a written warranty?",
    answer:
      "Yes! Both our pre-construction soil barriers and post-construction drill-fill-seal treatments include written service warranties with scheduled annual inspection follow-ups.",
  },
  {
    category: "Safety",
    question: "Are your commercial documents FSSAI and HACCP audit-ready?",
    answer:
      "Yes. Commercial and industrial clients receive numbered station maps, service completion reports, chemical approval details, and trend logs built to support FSSAI, ISO, GMP, and HACCP hygiene audits.",
  },
];

export const HERO_SLIDES = [
  {
    image: "/images/hero-banner.jpg",
    alt: "Star Pest Management specialist in modern Vijayawada home",
    caption: "Residential Protection • Kanuru & Vijayawada",
  },
  {
    image: "/images/commercial-service.jpg",
    alt: "Commercial pest control hygiene inspection in stainless steel kitchen",
    caption: "Commercial IPM • Hotels, Hospitals & Offices",
  },
  {
    image: "/images/industrial-service.jpg",
    alt: "Industrial warehouse pest management rodent station monitoring",
    caption: "Industrial Pest Defense • Warehouses & Factories",
  },
] as const;
