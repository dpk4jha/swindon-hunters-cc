import type { MetadataRoute } from "next";
import { loadConfig } from "@/config/env";
import { FOOTER_ITEMS, NAV_ITEMS, NEWS_POSTS, TEAMS } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = loadConfig();
  const base = siteUrl.replace(/\/$/, "");
  const paths = new Set<string>([
    ...NAV_ITEMS.map((i) => i.href),
    ...FOOTER_ITEMS.map((i) => i.href),
    ...TEAMS.map((t) => `/teams/${t.slug}`),
    ...NEWS_POSTS.map((p) => `/news/${p.slug}`),
  ]);
  return [...paths].map((path) => ({ url: `${base}${path === "/" ? "" : path}` }));
}
