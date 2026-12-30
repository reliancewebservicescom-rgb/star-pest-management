export const SITE_URL = "https://starpestmanagement.in";

export const BUSINESS = {
  name: "Star Pest Management",
  shortName: "Star Pest",
  alternateName: "Star Pest Control — Knight Against Pest",
  tagline: "Knight Against Pest",
  phone: "+919490143000",
  phoneDisplay: "+91 94901 43000",
  whatsappNumber: "919490143000",
  email: "contact.starpest@gmail.com",
  streetAddress: "19-377, Sai Neelima Towers, Vinayak Nagar, Kanuru",
  city: "Vijayawada",
  state: "Andhra Pradesh",
  postalCode: "520007",
  country: "IN",
  fullAddress:
    "19-377, Sai Neelima Towers, Vinayak Nagar, Kanuru, Vijayawada – 520007, Andhra Pradesh",
  workingHours: "Monday – Sunday: 7:00 AM – 9:00 PM",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=19-377%2C%20Sai%20Neelima%20Towers%2C%20Vinayak%20Nagar%2C%20Kanuru%2C%20Vijayawada%20520007&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=19-377+Sai+Neelima+Towers+Vinayak+Nagar+Kanuru+Vijayawada+520007",
  logo: "/images/logo.jpg",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Social profile links rendered in the fixed left-side vertical social bar,
 * mobile navigation drawer, and footer.
 * Update the placeholder URLs below with your official social handles.
 */
export const SOCIAL_LINKS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    tooltip: "Chat on WhatsApp",
    href: buildWhatsAppUrl(
      "Hello Star Pest Management! I would like to enquire about pest control services in Vijayawada."
    ),
    external: true,
  },
  {
    id: "facebook",
    label: "Facebook",
    tooltip: "Follow on Facebook",
    href: "https://www.facebook.com/starpestmanagement",
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    tooltip: "Follow on Instagram",
    href: "https://www.instagram.com/starpestmanagement",
    external: true,
  },
  {
    id: "youtube",
    label: "YouTube",
    tooltip: "Watch on YouTube",
    href: "https://www.youtube.com/@starpestmanagement",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    tooltip: "Connect on LinkedIn",
    href: "https://www.linkedin.com/company/star-pest-management",
    external: true,
  },
  {
    id: "phone",
    label: "Call Us",
    tooltip: `Call ${BUSINESS.phoneDisplay}`,
    href: `tel:${BUSINESS.phone}`,
    external: false,
  },
] as const;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const GOOGLE_REVIEWS_CONFIG = {
  businessName: "Star Pest Management, Kanuru, Vijayawada",
  rating: 4.9,
  totalReviews: 120,
  /**
   * Direct link to view Star Pest Management on Google Maps / Reviews.
   * Replace with your exact Google Business Profile short link (e.g. https://g.page/r/YOUR_ID/review)
   * or set NEXT_PUBLIC_GOOGLE_REVIEW_URL / GOOGLE_PLACE_ID in .env.local.
   */
  mapsReviewsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_REVIEWS_URL ||
    "https://www.google.com/maps/search/?api=1&query=Star+Pest+Management+19-377+Sai+Neelima+Towers+Vinayak+Nagar+Kanuru+Vijayawada+520007",
  writeReviewUrl:
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
    "https://www.google.com/maps/search/?api=1&query=Star+Pest+Management+Kanuru+Vijayawada+520007",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Anti-Termite Control",
        href: "/services/anti-termite-control",
        description: "Pre & post-construction barriers",
      },
      {
        label: "Cockroach Gel Control",
        href: "/services/cockroach-control",
        description: "Odorless kitchen gel baiting",
      },
      {
        label: "Bed Bug Elimination",
        href: "/services/bed-bug-elimination",
        description: "Two-stage egg cycle control",
      },
      {
        label: "Rodent & Rat Management",
        href: "/services/rodent-rat-management",
        description: "Locked bait boxes & logs",
      },
      {
        label: "Mosquito Fogging",
        href: "/services/mosquito-control-fogging",
        description: "Larvicidal & ULV fogging",
      },
      {
        label: "General Pest Control",
        href: "/services/general-pest-control",
        description: "Ants, spiders & silverfish",
      },
      {
        label: "Wood Borer Preservation",
        href: "/services/wood-borer-preservation",
        description: "Deep syringe timber care",
      },
      {
        label: "House Fly Control",
        href: "/services/house-fly-vector-control",
        description: "FSSAI-ready fly baits & ILTs",
      },
      {
        label: "Lizard Repellent",
        href: "/services/lizard-reptile-repellent",
        description: "Humane indoor barrier",
      },
      {
        label: "Disinfection & Sanitization",
        href: "/services/disinfection-sanitization",
        description: "Hospital-grade ULV misting",
      },
      {
        label: "Bird Netting & Spikes",
        href: "/services/bird-netting-spikes",
        description: "UV-proof balcony protection",
      },
      {
        label: "Snake & Bee Removal",
        href: "/services/snake-repellent-bee-removal",
        description: "Perimeter barrier & hive care",
      },
    ],
  },
  {
    label: "Sectors",
    href: "/sectors",
    children: [
      {
        label: "All Sectors Overview",
        href: "/sectors",
        description: "Tailored IPM programs for every property scale",
      },
      {
        label: "Residential Pest Control",
        href: "/sectors/residential",
        description: "Apartments, villas, homes & gated societies",
      },
      {
        label: "Commercial Pest Control",
        href: "/sectors/commercial",
        description: "Hotels, restaurants, offices, clinics & schools",
      },
      {
        label: "Industrial Pest Control",
        href: "/sectors/industrial",
        description: "Factories, warehouses, cold storage & logistics",
      },
    ],
  },
  { label: "Process", href: "/process" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/contact" },
];

export const STATS = [
  { value: 12, suffix: "+", decimals: 0, label: "Specialized Pest Solutions" },
  { value: 100, suffix: "%", decimals: 0, label: "Govt.-Approved Safe Formulations" },
  { value: 4.9, suffix: "/5", decimals: 1, label: "Customer Satisfaction Rating" },
  { value: 365, suffix: " Days", decimals: 0, label: "AMC Protection & Support" },
] as const;

export const MARQUEE_ITEMS = [
  "Pre & Post Anti-Termite Control",
  "Odorless Cockroach Gel Treatment",
  "Bed Bug Eradication",
  "Rodent & Rat Management",
  "Mosquito Fogging & Larvicidal",
  "FSSAI & HACCP Audit-Ready AMC",
  "Disinfection & Sanitization",
  "Bird Netting & Balcony Spikes",
] as const;

export const SERVICE_AREAS = [
  "Kanuru",
  "Vinayak Nagar",
  "Poranki",
  "Penamaluru",
  "Benz Circle",
  "Patamata",
  "Autonagar",
  "Governorpet",
  "Suryaraopet",
  "Bhavanipuram",
  "Gunadala",
  "Labbipet",
  "Ramavarappadu",
  "Gannavaram",
  "Kankipadu",
  "Vuyyuru",
  "Mangalagiri",
  "Tadepalli",
  "Amaravati",
  "Ibrahimpatnam",
  "Kondapalli",
  "Gudivada",
  "Guntur",
  "Nuzvid",
  "Eluru",
  "Vijayawada City",
  "Bangalore",
  "Chennai",
  "Coimbatore",
  "Mumbai",
  "Thiruvananthapuram",
  "Pune",
  "Delhi",
  "Bhiwandi",
  "Indore",
  "Andhra Pradesh",
  "Telangana",
] as const;

export const COMPLIANCE_TAGS = [
  "CIBRC Approved",
  "IPM Protocol",
  "FSSAI Ready",
  "Child & Pet Safe",
] as const;
