// app/robots.ts

import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/contants";

export default function robots(): MetadataRoute.Robots {
  const base = BASE_URL || "";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
