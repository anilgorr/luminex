export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { posts } from "@/lib/content";
import { locations, locationPath } from "@/lib/locations";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/windows", "/doors", "/renovations", "/gallery", "/press", "/luminex-difference", "/faq", "/contact", "/request-quote", "/blog", "/privacy-policy"];
  return [
    ...pages.map((p) => ({ url: site.url + p, lastModified: new Date(), changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...locations.map((l) => ({ url: site.url + locationPath(l), lastModified: new Date("2026-12-23"), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.updated ?? p.date), changeFrequency: "monthly" as const, priority: p.rich ? 0.7 : 0.5 })),
  ];
}
