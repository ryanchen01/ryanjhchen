import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date("2026-12-31"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/support/`,
      lastModified: new Date("2026-12-31"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/ten-and-twins/privacy/`,
      lastModified: new Date("2026-10-05"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/voxaview/privacy/`,
      lastModified: new Date("2026-09-30"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
