import type { MetadataRoute } from "next";
import { collections, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/portfolio", "/about", "/programme", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...collections.map((c) => ({ url: `${site.url}/portfolio/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
