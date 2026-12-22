import type { MetadataRoute } from "next";
import { IS_DEV_SITE, SITE_URL } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  if (IS_DEV_SITE) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
