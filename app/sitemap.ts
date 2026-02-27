import type { MetadataRoute } from "next";
import { siteConfig } from "@/src/siteConfig";

const routes = [
  "",
  "/projects",
  "/services",
  "/services/retaining-walls",
  "/services/paver-patios-driveways",
  "/services/sod-installation",
  "/services/irrigation",
  "/services/drainage",
  "/services/commercial-landscape-maintenance",
  "/services/weekly-landscape-maintenance",
  "/services/artificial-turf-installation",
  "/about",
  "/contact",
  "/privacy",
  "/terms/sms",
  "/retaining-walls-tacoma",
  "/paver-patios-tacoma",
  "/concrete-driveways-tacoma",
  "/landscape-renovations-tacoma",
  "/new-construction-landscape-tacoma",
  "/yard-cleanup-tacoma",
  "/commercial-landscaping-tacoma",
  "/weekly-landscape-maintenance-tacoma",
  "/artificial-turf-installation-tacoma",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${siteConfig.domain}`;

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route.startsWith("/lp/") ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/lp/") ? 0.8 : 0.9,
  }));
}
