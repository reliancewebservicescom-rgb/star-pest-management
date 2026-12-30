import type { Metadata, Viewport } from "next";
import { Cinzel, Inter, Outfit } from "next/font/google";
import "./globals.css";
import { BUSINESS, SITE_URL } from "@/data/site";
import { ToastProvider } from "@/components/ToastProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SiteHeader } from "@/components/SiteHeader";
import { SocialSidebar } from "@/components/SocialSidebar";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0d1832",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Star Pest Management | Knight Against Pest — Best Pest Control in Vijayawada",
    template: "%s | Star Pest Management Vijayawada",
  },
  description:
    "Star Pest Management in Kanuru, Vijayawada offers certified residential, commercial & industrial pest control services: Anti-Termite, Cockroach Gel, Bed Bug, Rodent, Mosquito Fogging, Wood Borer, Disinfection & Bird Netting. Call +91 9490143000 for a free inspection.",
  keywords: [
    "Star Pest Management",
    "pest control Vijayawada",
    "pest control Kanuru",
    "termite treatment Vijayawada",
    "cockroach gel control",
    "bed bug removal Vijayawada",
    "rodent control",
    "mosquito fogging",
    "commercial pest control AMC",
    "industrial pest management",
    "bird netting Vijayawada",
    "Services in Bangalore",
    "Services in Chennai",
    "Services in Coimbatore",
    "Services in Mumbai",
    "Services in Thiruvananthapuram",
    "Services in Pune",
    "Services in Delhi",
    "Services in Bhiwandi",
    "Services in Indore",
    "Services across Andhra Pradesh",
    "Services across Telangana",
  ],
  authors: [{ name: BUSINESS.name }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: "Star Pest Management — Knight Against Pest | Vijayawada",
    description:
      "Eco-safe, odorless, and certified residential, commercial & industrial pest control in Kanuru, Vijayawada. Call +91 94901 43000 for a free inspection.",
    images: [
      {
        url: "/images/logo.jpg",
        width: 800,
        height: 800,
        alt: "Star Pest Management Crest Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Star Pest Management — Knight Against Pest | Vijayawada",
    description:
      "Certified residential, commercial & industrial pest control in Vijayawada. Call +91 94901 43000.",
    images: ["/images/logo.jpg"],
  },
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PestControlService",
  name: BUSINESS.name,
  alternateName: BUSINESS.alternateName,
  image: `${SITE_URL}${BUSINESS.logo}`,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  priceRange: "₹₹",
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.postalCode,
    addressCountry: BUSINESS.country,
  },
  areaServed: [
    "Vijayawada",
    "Kanuru",
    "Poranki",
    "Penamaluru",
    "Benz Circle",
    "Gannavaram",
    "Mangalagiri",
    "Guntur",
    "Andhra Pradesh",
    "Telangana",
    "Bangalore",
    "Chennai",
    "Coimbatore",
    "Mumbai",
    "Thiruvananthapuram",
    "Pune",
    "Delhi",
    "Bhiwandi",
    "Indore",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:00",
      closes: "21:00",
    },
  ],
  slogan: BUSINESS.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${cinzel.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-700 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ToastProvider>
          <ScrollProgress />
          <SiteHeader />
          <SocialSidebar />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingActions />
        </ToastProvider>
      </body>
    </html>
  );
}
