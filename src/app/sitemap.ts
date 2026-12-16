import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/adult-vaccination/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/privacy/`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
