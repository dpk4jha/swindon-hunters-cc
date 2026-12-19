import type { MetadataRoute } from "next";
import { loadConfig } from "@/config/env";

export default function robots(): MetadataRoute.Robots {
  const { siteUrl } = loadConfig();
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
