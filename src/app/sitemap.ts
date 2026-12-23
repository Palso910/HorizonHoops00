import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/catalog";
import { ARTICLES } from "@/lib/journal";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/drop/0", "/journal", "/suivi", "/about", "/legal/mentions", "/legal/cgv", "/legal/confidentialite", "/legal/cookies"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.6 })),
    ...PRODUCTS.map((p) => ({ url: `${SITE.url}/product/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...ARTICLES.map((a) => ({ url: `${SITE.url}/journal/${a.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
