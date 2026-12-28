export interface LocationItem {
  slug: string;
  name: string;
  region: "Vijayawada Locality" | "Nearby Town";
  distanceFromOffice: string;
  responseTime: string;
  headline: string;
  description: string;
  highlights: string[];
  nearbyPoints: string[];
}

export const LOCATIONS: LocationItem[] = [
  {
    slug: "kanuru",
    name: "Kanuru",
    region: "Vijayawada Locality",
    distanceFromOffice: "Head Office",
    responseTime: "20–30 mins dispatch",
    headline: "Pest Control Services in Kanuru, Vijayawada",
    description:
      "Home to Star Pest Management's head office at Sai Neelima Towers, Vinayak Nagar. Our fastest doorstep response for apartments, independent houses, clinics, and commercial spaces in Kanuru.",
    highlights: [
      "Anti-termite soil & drill-fill-seal warranties",
      "Odorless kitchen cockroach gel baiting",
      "Apartment mosquito fogging & balcony bird netting",
    ],
    nearbyPoints: ["Vinayak Nagar", "Kamayyathopu", "Ashok Nagar", "Sanath Nagar"],
  },
  {
    slug: "poranki",
    name: "Poranki",
    region: "Vijayawada Locality",
    distanceFromOffice: "3.5 km from Kanuru",
    responseTime: "25–35 mins dispatch",
    headline: "Pest Control Services in Poranki, Vijayawada",
    description:
      "Trusted residential and gated-community pest management across Poranki — protecting villas, modular kitchens, schools, and supermarkets with CIBRC-approved odorless treatments.",
    highlights: [
      "Villa pre-construction anti-termite barriers",
      "Gated community mosquito & larvicidal care",
      "Safe bed bug & wood borer treatments",
    ],
    nearbyPoints: ["Bandar Road", "Tadigadapa", "Poranki Center", "Yanamalakuduru"],
  },
  {
    slug: "penamaluru",
    name: "Penamaluru",
    region: "Vijayawada Locality",
    distanceFromOffice: "6 km from Kanuru",
    responseTime: "30–40 mins dispatch",
    headline: "Pest Control Services in Penamaluru",
    description:
      "Complete home, farmhouse, and commercial pest protection along the Penamaluru belt including anti-termite barriers, snake repellent perimeters, and general pest maintenance.",
    highlights: [
      "Snake repellent perimeter barriers for open plots",
      "Pre & post-construction termite treatments",
      "Quarterly home general pest control AMC",
    ],
    nearbyPoints: ["Gosala", "Vanukuru", "Tadigadapa", "Kankipadu Road"],
  },
  {
    slug: "benz-circle",
    name: "Benz Circle",
    region: "Vijayawada Locality",
    distanceFromOffice: "4.5 km from Kanuru",
    responseTime: "25–35 mins dispatch",
    headline: "Pest Control Services near Benz Circle, Vijayawada",
    description:
      "Specialized commercial and hospitality pest control for hotels, restaurants, cafés, showrooms, and offices around Benz Circle with after-hours service and FSSAI-ready documentation.",
    highlights: [
      "After-hours odorless restaurant cockroach gel",
      "FSSAI & HACCP audit-ready fly & rodent AMC",
      "Discreet office & showroom sanitization",
    ],
    nearbyPoints: ["MG Road", "Labbipet", "Gayatri Nagar", "Pinnamaneni Polyclinic Rd"],
  },
  {
    slug: "patamata",
    name: "Patamata",
    region: "Vijayawada Locality",
    distanceFromOffice: "3 km from Kanuru",
    responseTime: "25–30 mins dispatch",
    headline: "Pest Control Services in Patamata, Vijayawada",
    description:
      "Rapid pest control for homes, hospitals, diagnostic clinics, hostels, and bakeries across Patamata with child-safe, low-odor public health formulations.",
    highlights: [
      "Hospital-grade ULV disinfection & sanitization",
      "Hostel & PG multi-stage bed bug eradication",
      "Cockroach, ant & lizard control packages",
    ],
    nearbyPoints: ["Patamata Lanka", "NTR Circle", "High School Rd", "Auto Nagar Gate"],
  },
  {
    slug: "autonagar",
    name: "Autonagar",
    region: "Vijayawada Locality",
    distanceFromOffice: "2.5 km from Kanuru",
    responseTime: "20–30 mins dispatch",
    headline: "Industrial & Commercial Pest Control in Autonagar",
    description:
      "Heavy-duty pest management for workshops, warehouses, godowns, cold storage units, and manufacturing plants across Vijayawada's premier industrial hub.",
    highlights: [
      "Numbered tamper-proof rodent bait stations",
      "Bird shed netting & pigeon spike exclusion",
      "ISO / GMP compliant service logbooks",
    ],
    nearbyPoints: ["Industrial Estate", "100 Feet Road", "Kanuru Cross", "Enikepadu"],
  },
  {
    slug: "gannavaram",
    name: "Gannavaram",
    region: "Nearby Town",
    distanceFromOffice: "18 km from Kanuru",
    responseTime: "45–60 mins dispatch",
    headline: "Pest Control Services in Gannavaram",
    description:
      "Dedicated residential, IT park, airport-corridor hospitality, and warehouse pest control serving Gannavaram and surrounding layouts with written warranties.",
    highlights: [
      "Commercial IT campus & hotel AMC contracts",
      "New-build villa pre-construction termite shield",
      "Rodent, mosquito fogging & snake repellent",
    ],
    nearbyPoints: ["Vijayawada Airport", "Kesarapalli", "Buddavaram", "Medha IT Park"],
  },
  {
    slug: "mangalagiri",
    name: "Mangalagiri",
    region: "Nearby Town",
    distanceFromOffice: "17 km from Kanuru",
    responseTime: "45–60 mins dispatch",
    headline: "Pest Control Services in Mangalagiri",
    description:
      "Eco-safe residential, apartment, textile showroom, and institutional pest control across Mangalagiri and the NH-16 corridor.",
    highlights: [
      "High-rise apartment balcony bird netting",
      "Odorless home cockroach & termite treatments",
      "Educational campus mosquito fogging plans",
    ],
    nearbyPoints: ["Chinnakakani", "NRI Hospital Rd", "Atmakuru", "NH-16 Corridor"],
  },
  {
    slug: "tadepalli",
    name: "Tadepalli",
    region: "Nearby Town",
    distanceFromOffice: "13 km from Kanuru",
    responseTime: "35–50 mins dispatch",
    headline: "Pest Control Services in Tadepalli",
    description:
      "Prompt pest management for riverside apartments, gated villas, restaurants, and offices across Tadepalli right across Prakasam Barrage from Vijayawada.",
    highlights: [
      "Gated community mosquito & vector control",
      "Kitchen cockroach gel & wood borer care",
      "Anti-termite protection for new interiors",
    ],
    nearbyPoints: ["Kunchanapalli", "Undavalli", "Vaddeswaram", "Sitanagaram"],
  },
  {
    slug: "amaravati",
    name: "Amaravati",
    region: "Nearby Town",
    distanceFromOffice: "28 km from Kanuru",
    responseTime: "Same-day scheduled visit",
    headline: "Pest Control Services in Amaravati Capital Region",
    description:
      "Certified pre-construction anti-termite, residential, institutional, and campus pest management across Amaravati and surrounding development zones.",
    highlights: [
      "3-stage pre-construction soil & pipe reticulation",
      "University & office complex AMC programs",
      "Outdoor mosquito fogging & snake barriers",
    ],
    nearbyPoints: ["Thullur", "Velagapudi", "Rayapudi", "Mandadam"],
  },
  {
    slug: "gudivada",
    name: "Gudivada",
    region: "Nearby Town",
    distanceFromOffice: "38 km from Kanuru",
    responseTime: "Same-day / Next-day visit",
    headline: "Pest Control Services in Gudivada",
    description:
      "Reliable residential, rice-mill/warehouse, and commercial pest control teams traveling directly from Vijayawada to serve homes and businesses in Gudivada.",
    highlights: [
      "Godown rodent & stored-grain pest protection",
      "Home termite drill-fill-seal warranties",
      "Bed bug, cockroach & mosquito treatments",
    ],
    nearbyPoints: ["Eluru Road", "Bantumilli Rd", "Pamarru", "Vuyyuru"],
  },
  {
    slug: "guntur",
    name: "Guntur",
    region: "Nearby Town",
    distanceFromOffice: "36 km from Kanuru",
    responseTime: "Same-day / Next-day visit",
    headline: "Pest Control Services in Guntur",
    description:
      "Professional residential, commercial, cold-storage, and industrial pest control serving Guntur city and surrounding agricultural processing corridors.",
    highlights: [
      "Cold storage & spice warehouse rodent AMC",
      "Hotel, hospital & restaurant IPM contracts",
      "Pre/post-construction anti-termite service",
    ],
    nearbyPoints: ["Brodipet", "Lakshmipuram", "Arundelpet", "Pedakakani"],
  },
];

export const EXTRA_NEARBY_AREAS = [
  "Governorpet",
  "Suryaraopet",
  "Bhavanipuram",
  "Gunadala",
  "Labbipet",
  "Ramavarappadu",
  "Enikepadu",
  "Prasadampadu",
  "Kankipadu",
  "Vuyyuru",
  "Pamarru",
  "Ibrahimpatnam",
  "Kondapalli",
  "Mylavaram",
  "Nuzvid",
  "Hanuman Junction",
  "Eluru",
  "Tenali",
  "Nandigama",
  "Jaggayyapeta",
] as const;

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return LOCATIONS.find((loc) => loc.slug === slug);
}
