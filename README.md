# Star Pest Management — Multi-Page Next.js Website

A complete, responsive, SEO-friendly multi-page website built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4** for **Star Pest Management** (*Knight Against Pest*), Kanuru, Vijayawada.

## Pages & Routes

- `/` — Home (Hero carousel, quick inspection bar, animated stats, trust marquee, about preview, filterable services, sector showcase, Star Standard why-us band, 4-step process, reviews, FAQ, CTA banner)
- `/about` — About Us, mission/vision/promise, local coverage across Vijayawada
- `/services` — All 12 services with live search, category filtering & Quick View modal
- `/services/[slug]` — 12 statically generated SEO service detail pages
- `/sectors` — Overview of Residential, Commercial & Industrial pest control
- `/sectors/residential` — Dedicated Residential Pest Control page
- `/sectors/commercial` — Dedicated Commercial Pest Control AMC page
- `/sectors/industrial` — Dedicated Industrial Pest Control page
- `/process` — Detailed 4-step IPM methodology & Why Choose Us
- `/reviews` — Verified customer testimonials & categorized FAQ accordion
- `/contact` — Validated enquiry form (supports `?service=` pre-selection), WhatsApp integration, address & Google Maps embed
- `/sitemap.xml` & `/robots.txt` — Auto-generated SEO routes

## Updating Business & Social Links

All contact details, service areas, navigation items, and social profile URLs live in one file:

- `src/data/site.ts` — Update `BUSINESS` and `SOCIAL_LINKS` (Facebook, Instagram, YouTube, LinkedIn placeholder URLs)

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build & Verification

```bash
npm run typecheck
npm run build
npm run start
```
