import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about/",
    "/services/",
    "/services/plumbing/",
    "/services/grouting/",
    "/services/bathroom-renovation/",
    "/gallery/",
    "/contact/",
    "/privacy-policy/",
    "/terms-and-conditions/",
  ];

  const lastModified = new Date("2026-12-27");

  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1.0
        : route.startsWith("/services")
          ? 0.9
          : route === "/contact/" || route === "/gallery/"
            ? 0.8
            : 0.6,
  }));
}
