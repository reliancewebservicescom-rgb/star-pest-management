import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { SERVICES } from "@/data/services";
import { SECTORS } from "@/data/sectors";
import { INDIA_LOCATIONS, LOCATIONS } from "@/data/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/sectors",
    "/locations",
    "/process",
    "/reviews",
    "/contact",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const serviceRoutes = SERVICES.map((svc) => ({
    url: `${SITE_URL}/services/${svc.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const sectorRoutes = SECTORS.map((sec) => ({
    url: `${SITE_URL}/sectors/${sec.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const locationRoutes = [...LOCATIONS, ...INDIA_LOCATIONS].map((loc) => ({
    url: `${SITE_URL}/locations/${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...sectorRoutes, ...locationRoutes];
}
