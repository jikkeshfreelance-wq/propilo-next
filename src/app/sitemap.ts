import { MetadataRoute } from "next";

const SITE_URL = "https://propilo.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/services/ai-engineering",
    "/services/product-engineering",
    "/services/hardware-embedded",
    "/services/growth-engineering",
    "/services/cloud-data",
    "/products",
    "/industries",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : route.startsWith("/services/") ? 0.8 : 0.7,
  }));

  return routes;
}
