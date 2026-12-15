import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${base}/desarrollo-web-iquique`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
  ];
}
