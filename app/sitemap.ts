import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { sitemapRoutes } from "@/lib/routes";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...sitemapRoutes.map((path) => ({
      url: absolute(path),
      lastModified: now,
      changeFrequency: (path === "/" || path === "/wall-of-wins" || path === "/blog" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "/" ? 1 : 0.7,
    })),
    ...getPosts().map((p) => ({ url: absolute(`/blog/${p.slug}`), lastModified: new Date(p.updated ?? p.date), priority: 0.6 })),
  ];
}
