import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/seo";

export default function robots(): MetadataRoute.Robots {
  const base = SITE_URL;
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${base}/sitemap.xml` };
}
