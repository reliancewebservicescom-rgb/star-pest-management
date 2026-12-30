export type ServiceCategory = "residential" | "commercial" | "industrial" | "specialty";

export type ServiceIconName =
  | "shield-plus"
  | "bug"
  | "bed-double"
  | "mouse"
  | "droplets"
  | "home"
  | "trees"
  | "sparkles"
  | "moon"
  | "flask-conical"
  | "bird"
  | "layers";

export interface ServiceItem {
  slug: string;
  key: string;
  title: string;
  shortTitle: string;
  tag: string;
  sectorLabel: string;
  categories: ServiceCategory[];
  icon: ServiceIconName;
  image: string;
  summary: string;
  description: string;
  highlights: string[];
  points: string[];
  idealFor: string;
  safetyNote: string;
  warranty: string;
  duration: string;
  steps: { title: string; detail: string }[];
}

export const SERVICE_CATEGORIES: { id: ServiceCategory | "all"; label: string }[] = [
  { id: "all", label: "All Services (12)" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "industrial", label: "Industrial" },
  { id: "specialty", label: "Specialty Care" },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "anti-termite-control",
    key: "termite",
    title: "Anti-Termite Control (Pre & Post Construction)",
    shortTitle: "Anti-Termite Control",
    tag: "Most Popular",
    sectorLabel: "Residential • Commercial • Industrial",
    categories: ["residential", "commercial", "industrial"],
    icon: "shield-plus",
    image: "/images/hero-banner.jpg",
    summary:
      "Pre-construction soil barriers, reticulation pipe networks, and post-construction drill-fill-seal treatments with written warranties.",
    description:
      "Long-term structural protection against subterranean termites using precision soil barrier treatments, under-slab pipe reticulation networks, and drill-fill-seal chemical injection tailored to Indian homes and commercial structures.",
    highlights: [
      "3-stage foundation trenching & pipe refilling",
      "Protects woodwork, frames & flooring",
    ],
    points: [
      "Pre-construction 3-stage anti-termite soil treatment & trenching",
      "Porous reticulation pipe network with refilling ports & NRV",
      "Post-construction drill-fill-seal treatment for walls, floors & skirting",
      "CIBRC-approved, low-odor termiticides safe around family spaces",
      "Written service warranty with scheduled inspection check-ups",
    ],
    idealFor:
      "New constructions, villas, apartments, wooden interiors, offices & godowns.",
    safetyNote:
      "Non-repellent, CIBRC-approved termiticides injected cleanly inside drilled channels and sealed neatly with matching filler.",
    warranty: "Up to 5–10 Years Written Structural Warranty",
    duration: "3–6 hours (Post-Construction) | Stage-wise (Pre-Construction)",
    steps: [
      {
        title: "Moisture & Mud-Tube Survey",
        detail: "Identify active termite entry points around skirting, door frames, and wardrobes.",
      },
      {
        title: "Precision Drilling / Trenching",
        detail: "Drill discreet wall-floor junction holes or treat foundation soil uniformly.",
      },
      {
        title: "Chemical Barrier Injection",
        detail: "Pump calibrated termiticide emulsion to create an unbroken protective shield.",
      },
      {
        title: "Neat Sealing & Warranty Card",
        detail: "Seal all ports flush and issue documented warranty with annual check-up dates.",
      },
    ],
  },
  {
    slug: "cockroach-control",
    key: "cockroach",
    title: "Odorless Cockroach Control",
    shortTitle: "Cockroach Control",
    tag: "Odorless Gel",
    sectorLabel: "Residential • Commercial",
    categories: ["residential", "commercial"],
    icon: "bug",
    image: "/images/residential-service.jpg",
    summary:
      "Safe, odorless gel baiting and precision crack-and-crevice spray eliminating cockroaches from kitchens, hotels, and restaurants.",
    description:
      "Fast-acting, odorless gel baiting paired with targeted crack-and-crevice treatment that eliminates German and American cockroaches right at their nesting source with zero disruption to your kitchen.",
    highlights: [
      "No kitchen evacuation required",
      "Long-lasting colony elimination",
    ],
    points: [
      "Zero-smell herbal & gel bait applied near hinges, drains & cabinets",
      "No need to vacate the kitchen or empty all utensils",
      "Domino-effect colony elimination within days of treatment",
      "Targeted residual spray in dark plumbing zones & garbage areas",
      "Safe for children, elders & pets when applied by our team",
    ],
    idealFor:
      "Home kitchens, apartments, restaurants, cloud kitchens, bakeries & hotels.",
    safetyNote:
      "Zero airborne fumes — targeted gel dots placed strictly inside hidden cabinet hinges, appliances, and crevices.",
    warranty: "90-Day Service Guarantee (or Quarterly AMC Coverage)",
    duration: "30–60 minutes per residential kitchen",
    steps: [
      {
        title: "Harborage Mapping",
        detail: "Inspect behind refrigerators, sink cabinets, gas lines, and drainage traps.",
      },
      {
        title: "Odorless Gel Baiting",
        detail: "Apply micro-droplets of professional bait gel in dark nesting zones.",
      },
      {
        title: "Drain & Perimeter Shield",
        detail: "Apply targeted residual spray in utility shafts, drains, and waste bins.",
      },
      {
        title: "Sanitation Guidance",
        detail: "Share quick moisture and gap-sealing tips to prevent future re-infestation.",
      },
    ],
  },
  {
    slug: "bed-bug-elimination",
    key: "bedbug",
    title: "Bed Bug Elimination Treatment",
    shortTitle: "Bed Bug Elimination",
    tag: "Multi-Stage",
    sectorLabel: "Residential • Commercial",
    categories: ["residential", "commercial"],
    icon: "bed-double",
    image: "/images/star-specialist.jpg",
    summary:
      "Intensive chemical & heat-assisted eradication targeting adult bed bugs and hidden eggs inside mattresses, sofas, and crevices.",
    description:
      "Intensive multi-stage eradication process combining heat/steam guidance and deep crevice spraying to destroy adult bed bugs, nymphs, and stubborn hidden eggs across bedrooms and hospitality spaces.",
    highlights: [
      "Two-stage follow-up breaks egg cycle",
      "Ideal for homes, hostels & hotels",
    ],
    points: [
      "Thorough inspection of mattresses, bed frames, sofas & headboards",
      "Targeted treatment inside switchboards, curtain folds & wall cracks",
      "Two-visit follow-up protocol to break the egg-hatching cycle",
      "Low-staining, government-approved public health formulations",
      "Clear post-treatment hygiene checklist for lasting relief",
    ],
    idealFor:
      "Bedrooms, hostels, PGs, hotels, guest houses, dormitories & sleeper transport.",
    safetyNote:
      "Low-staining formulations applied safely with simple ventilation and re-entry timing explained clearly before work.",
    warranty: "Dual-Visit Treatment Plan with Follow-Up Warranty",
    duration: "60–90 minutes per visit (2 visits spaced 10–14 days apart)",
    steps: [
      {
        title: "Seam & Crevice Audit",
        detail: "Check mattress piping, wooden slats, headboards, sofas, and switch plates.",
      },
      {
        title: "Deep First Treatment",
        detail: "Apply targeted emulsion into every active harborage seam and wall crack.",
      },
      {
        title: "Laundry & Heat Guidance",
        detail: "Guide high-temperature washing for linens to eliminate stray eggs.",
      },
      {
        title: "Second Follow-Up Visit",
        detail: "Return in 10–14 days to break the hatching cycle completely.",
      },
    ],
  },
  {
    slug: "rodent-rat-management",
    key: "rodent",
    title: "Rodent & Rat Management",
    shortTitle: "Rodent & Rat Management",
    tag: "Audit-Ready",
    sectorLabel: "Residential • Commercial • Industrial",
    categories: ["residential", "commercial", "industrial"],
    icon: "mouse",
    image: "/images/industrial-service.jpg",
    summary:
      "Tamper-resistant bait stations, glue traps, burrow closing, and entry proofing to protect cables, stock, and food safety.",
    description:
      "Integrated rodent management designed to stop rats and mice from damaging electrical wiring, contaminating food stock, or spreading disease across residential and industrial facilities.",
    highlights: [
      "Child & pet-safe locked bait boxes",
      "Routine monitoring logs for warehouses",
    ],
    points: [
      "Detailed entry-point survey, burrow closing & proofing recommendations",
      "Lockable, tamper-resistant bait stations for indoor & perimeter safety",
      "High-catch glue boards & mechanical snap traps for sensitive zones",
      "Routine monitoring logs tailored for commercial & warehouse audits",
      "Safe placement keeping children and pets completely protected",
    ],
    idealFor:
      "Homes, supermarkets, restaurants, warehouses, pharma & manufacturing units.",
    safetyNote:
      "All bait blocks remain sealed inside locked, tamper-resistant stations completely inaccessible to children, pets, and non-target animals.",
    warranty: "Monthly / Quarterly Monitoring AMC Available",
    duration: "1–3 hours initial setup depending on perimeter size",
    steps: [
      {
        title: "Runway & Burrow Inspection",
        detail: "Map gnaw marks, droppings, wall gaps, roof conduits, and loading docks.",
      },
      {
        title: "Exclusion & Proofing Advice",
        detail: "Highlight pipe gaps, shutter clearances, and burrows requiring sealing.",
      },
      {
        title: "Station & Trap Deployment",
        detail: "Install numbered tamper-proof bait boxes and indoor capture traps.",
      },
      {
        title: "Trend Log Reporting",
        detail: "Track consumption activity each visit for audit-ready compliance.",
      },
    ],
  },
  {
    slug: "mosquito-control-fogging",
    key: "mosquito",
    title: "Mosquito Control & Fogging",
    shortTitle: "Mosquito Control & Fogging",
    tag: "Vector Shield",
    sectorLabel: "Residential • Commercial • Industrial",
    categories: ["residential", "commercial", "industrial"],
    icon: "droplets",
    image: "/images/about-team.jpg",
    summary:
      "Targeted larvicide treatment, wall resting-zone sprays, and thermal/ULV fogging against Dengue, Malaria & Chikungunya vectors.",
    description:
      "Comprehensive vector-control program reducing Dengue, Malaria, and Chikungunya mosquito populations across indoor resting zones and outdoor breeding sites.",
    highlights: [
      "Larval survey & breeding control",
      "Apartment & campus fogging schedules",
    ],
    points: [
      "Stagnant water & larval source survey with eco-safe larvicide dosing",
      "Indoor residual wall resting-zone spray for hidden adult mosquitoes",
      "Thermal & cold ULV fogging for gardens, parking lots & societies",
      "Scheduled evening fogging programs for gated communities & campuses",
      "Rapid response during monsoon and high-outbreak seasons",
    ],
    idealFor:
      "Apartments, gated communities, schools, hospitals, parks & factory campuses.",
    safetyNote:
      "WHO-recommended larvicides and low-smoke ULV misting calibrated specifically for safe dusk application.",
    warranty: "Fortnightly & Monthly Society Fogging Plans",
    duration: "45–90 minutes depending on campus acreage",
    steps: [
      {
        title: "Breeding Site Survey",
        detail: "Check sumps, terraces, AC trays, drains, and planter saucers.",
      },
      {
        title: "Larvicidal Dosing",
        detail: "Neutralize mosquito larvae before they mature into biting adults.",
      },
      {
        title: "Resting-Zone Treatment",
        detail: "Apply odorless residual protection behind curtains and shaded walls.",
      },
      {
        title: "Evening ULV / Thermal Fogging",
        detail: "Knock down adult mosquitoes across gardens, parking lots, and driveways.",
      },
    ],
  },
  {
    slug: "general-pest-control",
    key: "general",
    title: "General Pest Control (GPC) & Ants",
    shortTitle: "General Pest Control & Ants",
    tag: "Best Value",
    sectorLabel: "Residential • Commercial",
    categories: ["residential", "commercial"],
    icon: "home",
    image: "/images/residential-service.jpg",
    summary:
      "All-round preventive defense against ants, silverfish, spiders, earwigs, and crawling insects ideal for quarterly AMC protection.",
    description:
      "Complete preventive protection against everyday crawling pests including ants, spiders, silverfish, earwigs, and small house insects for year-round peace of mind.",
    highlights: [
      "Targeted red & black ant colony baiting",
      "Spider web removal & perimeter spray",
    ],
    points: [
      "Eco-safe perimeter & crack-and-crevice spray treatment",
      "Specialized ant baiting for red & black kitchen ant colonies",
      "Web removal & residual spider repellent along ceilings & corners",
      "Ideal as a quarterly Annual Maintenance Contract (AMC)",
      "Odorless indoor options with minimal downtime",
    ],
    idealFor:
      "Independent houses, flats, offices, clinics, retail stores & classrooms.",
    safetyNote:
      "Mild, low-odor indoor formulations drying quickly with no sticky or staining wall residue.",
    warranty: "Quarterly Annual Maintenance Contract (AMC)",
    duration: "45–75 minutes per standard 2BHK/3BHK property",
    steps: [
      {
        title: "Interior Perimeter Inspection",
        detail: "Locate ant trails, spider webs, skirting gaps, and bathroom drains.",
      },
      {
        title: "Targeted Ant & Gel Baiting",
        detail: "Eliminate foraging red and black ant colonies at their nest source.",
      },
      {
        title: "Web Removal & Residual Spray",
        detail: "Clear corners and apply protective barrier along windows and doors.",
      },
      {
        title: "Preventive Care Tips",
        detail: "Schedule reminders for seasonal maintenance visits.",
      },
    ],
  },
  {
    slug: "wood-borer-preservation",
    key: "woodborer",
    title: "Wood Borer & Timber Preservation",
    shortTitle: "Wood Borer Preservation",
    tag: "Wood Care",
    sectorLabel: "Residential • Commercial",
    categories: ["residential", "commercial", "specialty"],
    icon: "trees",
    image: "/images/hero-banner.jpg",
    summary:
      "Precision oil-based syringe injection saving expensive furniture, wardrobes, plywood panels, and teak doors from wood dust.",
    description:
      "Deep-penetrating preservative treatment engineered to rescue furniture, doors, frames, and plywood wardrobes from destructive wood-boring beetles and fine sawdust fallout.",
    highlights: [
      "Deep pinhole chemical injection",
      "Protective surface timber coating",
    ],
    points: [
      "Precision syringe injection directly into active borer pinholes",
      "Protective oil-based chemical coating over exposed timber surfaces",
      "Stops fine wood-dust fallout and hollowing inside expensive furniture",
      "Safe preservation for antique woodwork, doors & modular panels",
      "Preventive timber care advice for moisture-prone zones",
    ],
    idealFor:
      "Wardrobes, teakwood doors, wooden flooring, libraries & furniture showrooms.",
    safetyNote:
      "Applied precisely into wood pores using calibrated syringe nozzles to minimize excess surface exposure.",
    warranty: "Up to 2 Years Protection Warranty",
    duration: "1–3 hours depending on furniture & woodwork volume",
    steps: [
      {
        title: "Acoustic & Dust Inspection",
        detail: "Pinpoint fresh powder fallout and active emergence holes in timber.",
      },
      {
        title: "Precision Syringe Injection",
        detail: "Inject deep-penetrating preservative directly into internal tunnels.",
      },
      {
        title: "Timber Surface Coating",
        detail: "Seal unfinished plywood edges and rear panels against re-attack.",
      },
      {
        title: "Post-Treatment Monitoring",
        detail: "Verify zero fresh sawdust activity during scheduled follow-up.",
      },
    ],
  },
  {
    slug: "house-fly-vector-control",
    key: "housefly",
    title: "House Fly & Vector Control",
    shortTitle: "House Fly & Vector Control",
    tag: "FSSAI Ready",
    sectorLabel: "Commercial • Industrial",
    categories: ["commercial", "industrial"],
    icon: "sparkles",
    image: "/images/commercial-service.jpg",
    summary:
      "Targeted fly baits, resting-wall sprays, and UV insect light trap guidance for hygienic restaurants, bakeries, and food plants.",
    description:
      "Audit-friendly fly management for food service and hospitality spaces combining sanitation mapping, targeted residual baits, and UV trap placement guidance.",
    highlights: [
      "Waste & drain breeding site treatment",
      "Audit documentation for food businesses",
    ],
    points: [
      "Breeding site inspection around waste bins, drains & loading bays",
      "Targeted fly bait application & exterior resting-wall treatment",
      "Placement advisory for commercial UV Insect Light Traps (ILTs)",
      "Supports FSSAI, HACCP & hospitality hygiene audit readiness",
      "Scheduled AMC servicing with documented inspection logs",
    ],
    idealFor:
      "Hotels, restaurants, sweet shops, dairy plants, food courts & hospitals.",
    safetyNote:
      "Zero spray near open food preparation surfaces — strict non-contamination protocols for hospitality compliance.",
    warranty: "Audit-Ready Monthly & Bi-Weekly Commercial AMC",
    duration: "60–90 minutes per commercial kitchen/unit",
    steps: [
      {
        title: "Attractant & Waste Audit",
        detail: "Inspect garbage bays, floor drains, loading doors, and light zones.",
      },
      {
        title: "Exterior Bait & Wall Shield",
        detail: "Apply residual fly formulations strictly on outer resting surfaces.",
      },
      {
        title: "UV ILT Placement Advisory",
        detail: "Optimize fly catcher positioning away from food prep counters.",
      },
      {
        title: "FSSAI Audit Documentation",
        detail: "Deliver signed service records and corrective action logs.",
      },
    ],
  },
  {
    slug: "lizard-reptile-repellent",
    key: "lizard",
    title: "Lizard & Reptile Repellent",
    shortTitle: "Lizard & Reptile Repellent",
    tag: "Herbal Safe",
    sectorLabel: "Residential • Commercial",
    categories: ["residential", "commercial", "specialty"],
    icon: "moon",
    image: "/images/residential-service.jpg",
    summary:
      "Humane, non-toxic repellent spraying around windows, vents, ceilings, and lights to keep living spaces and offices lizard-free.",
    description:
      "Humane, non-toxic herbal and safe repellent treatment applied along entry points to deter lizards from walls, ceilings, kitchens, and balconies.",
    highlights: [
      "Clean, stain-free perimeter barrier",
      "Safe for family homes & kitchens",
    ],
    points: [
      "Targeted barrier spraying around windows, doors & exhaust vents",
      "Safe formulations designed for homes with children and elders",
      "Reduces insect prey attraction around tube lights and outdoor fixtures",
      "Fast, clean application leaving zero unpleasant residue",
      "Best paired with General Pest Control for year-round comfort",
    ],
    idealFor:
      "Homes, apartments, kitchens, temples, offices & clean storage areas.",
    safetyNote:
      "100% humane deterrent approach using low-toxicity repellent extracts safe around families.",
    warranty: "Best Results on Bi-Annual / Quarterly Maintenance",
    duration: "30–45 minutes per home",
    steps: [
      {
        title: "Entry-Point Assessment",
        detail: "Identify window frames, exhaust fans, balcony doors, and light fixtures.",
      },
      {
        title: "Repellent Perimeter Spray",
        detail: "Create an invisible scent barrier along frequent wall travel paths.",
      },
      {
        title: "Insect Food-Source Reduction",
        detail: "Reduce tiny night-flying bugs that attract wall lizards indoors.",
      },
      {
        title: "Lighting & Sealing Tips",
        detail: "Recommend simple mesh and warm-light adjustments.",
      },
    ],
  },
  {
    slug: "disinfection-sanitization",
    key: "sanitization",
    title: "Disinfection & Sanitization Services",
    shortTitle: "Disinfection & Sanitization",
    tag: "Hospital-Grade",
    sectorLabel: "Residential • Commercial • Industrial",
    categories: ["residential", "commercial", "industrial"],
    icon: "flask-conical",
    image: "/images/commercial-service.jpg",
    summary:
      "Broad-spectrum ULV misting and surface sanitization removing germs, viruses, bacteria, and odors for healthier indoor spaces.",
    description:
      "Hospital-grade ULV fogging and surface disinfection eliminating harmful bacteria, viruses, fungi, and foul odors across enclosed residential, healthcare, and workplace spaces.",
    highlights: [
      "Non-corrosive, fast-drying mist",
      "Clinics, homes, offices & schools",
    ],
    points: [
      "Fine-mist ULV cold fogging reaching corners & high-touch zones",
      "Government-approved, non-corrosive broad-spectrum disinfectants",
      "Special care for keyboards, workstations, dining tables & handles",
      "Fast drying time allowing swift re-entry into rooms and offices",
      "Ideal for move-in deep cleaning, post-illness & commercial hygiene",
    ],
    idealFor:
      "Homes, hospitals, clinics, schools, gyms, offices, showrooms & warehouses.",
    safetyNote:
      "Non-corrosive, biodegradable disinfectant safe for electronics, fabrics, and food-adjacent counters once dry.",
    warranty: "One-Time Deep Sanitization or Scheduled Hygiene Plans",
    duration: "30–60 minutes with quick re-entry (~45 min drying)",
    steps: [
      {
        title: "High-Touch Zone Mapping",
        detail: "Prioritize door handles, switches, desks, washrooms, and AC vents.",
      },
      {
        title: "Precision Surface Wipe/Spray",
        detail: "Sanitize critical touchpoints using broad-spectrum solution.",
      },
      {
        title: "ULV Cold Fogging",
        detail: "Disperse ultra-fine micro-droplets into hard-to-reach crevices.",
      },
      {
        title: "Ventilation & Completion Note",
        detail: "Confirm drying window and share hygiene completion confirmation.",
      },
    ],
  },
  {
    slug: "bird-netting-spikes",
    key: "bird",
    title: "Bird Netting & Balcony Spikes",
    shortTitle: "Bird Netting & Spikes",
    tag: "Humane Install",
    sectorLabel: "Specialty • Residential • Commercial",
    categories: ["residential", "commercial", "industrial", "specialty"],
    icon: "bird",
    image: "/images/about-team.jpg",
    summary:
      "UV-stabilized balcony netting and stainless-steel pigeon spikes keeping balconies, AC ledges, and factory roofs spotless.",
    description:
      "Humane, durable pigeon and bird exclusion systems that keep balconies, AC outdoor units, ducts, and factory rafters spotless, allergen-free, and protected from nesting damage.",
    highlights: [
      "Nearly invisible weather-proof HDPE net",
      "Stops droppings & nesting damage",
    ],
    points: [
      "UV-stabilized, transparent HDPE anti-bird netting for balconies",
      "Rust-free polycarbonate & stainless-steel bird spikes for ledges",
      "Prevents foul droppings, feather allergens & blocked drainage pipes",
      "Neat, nearly invisible installation preserving building aesthetics",
      "Custom measurements for high-rise flats & industrial sheds",
    ],
    idealFor:
      "Apartment balconies, AC ledges, hospital windows, ducts & warehouse roofs.",
    safetyNote:
      "100% humane exclusion — prevents perching and nesting without harming birds.",
    warranty: "Long-Life UV-Stabilized Material Warranty",
    duration: "2–5 hours per residential balcony set",
    steps: [
      {
        title: "Laser Measurement & Quote",
        detail: "Measure balcony openings, AC ducts, and ledge lengths accurately.",
      },
      {
        title: "Sanitized Surface Prep",
        detail: "Clear existing nesting debris and prep edges for clean mounting.",
      },
      {
        title: "Tensioned Net / Spike Install",
        detail: "Anchor rust-proof hooks and tension net cleanly with zero sagging.",
      },
      {
        title: "Safety & Aesthetic Check",
        detail: "Verify full gap closure while keeping natural airflow and view.",
      },
    ],
  },
  {
    slug: "snake-repellent-bee-removal",
    key: "snakebee",
    title: "Snake Repellent & Honey Bee Removal",
    shortTitle: "Snake Repellent & Bee Removal",
    tag: "Safety Barrier",
    sectorLabel: "Specialty • Industrial • Residential",
    categories: ["residential", "industrial", "specialty"],
    icon: "layers",
    image: "/images/industrial-service.jpg",
    summary:
      "Protective perimeter snake barriers for gardens & open plots plus safe, protective-gear relocation of active honey bee hives.",
    description:
      "Specialized safety services creating protective snake-deterrent perimeters around open properties and safely relocating active honey bee hives away from human activity.",
    highlights: [
      "Eco-safe perimeter repellent application",
      "Rapid emergency bee comb removal",
    ],
    points: [
      "Eco-friendly granular & liquid snake repellent perimeter barriers",
      "Vegetation & entry-gap assessment for plots, gardens & farmhouses",
      "Safe, protective-gear honey bee comb removal & relocation",
      "Minimizes risk of stings and bites around kids and staff",
      "Prompt emergency dispatch across Vijayawada & surrounding towns",
    ],
    idealFor:
      "Farmhouses, villas, solar plants, factories, apartments & school campuses.",
    safetyNote:
      "Executed strictly by trained technicians wearing full protective safety suits and eco-responsible repellents.",
    warranty: "Same-Day Emergency Dispatch & Perimeter Re-Treatment Plans",
    duration: "1–2 hours depending on site perimeter or hive elevation",
    steps: [
      {
        title: "Risk & Perimeter Assessment",
        detail: "Inspect compound walls, overgrowth, rubble, or elevated hive location.",
      },
      {
        title: "Safety Zone Setup",
        detail: "Ensure family, pets, and workers remain safely clear during work.",
      },
      {
        title: "Barrier / Relocation Execution",
        detail: "Apply repellent bands or safely remove and relocate honey bee comb.",
      },
      {
        title: "Prevention Recommendations",
        detail: "Share habitat trimming and gap-sealing tips for lasting safety.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRelatedServices(slug: string, count = 3): ServiceItem[] {
  const current = getServiceBySlug(slug);
  if (!current) return SERVICES.slice(0, count);
  const scored = SERVICES.filter((s) => s.slug !== slug).map((s) => ({
    service: s,
    score: s.categories.filter((c) => current.categories.includes(c)).length,
  }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, count).map((x) => x.service);
}
