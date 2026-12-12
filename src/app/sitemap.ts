import type { MetadataRoute } from "next";
import { getWallData, SITE_URL } from "@/lib/data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const d = await getWallData();
  return [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    ...d.events.map((e) => ({ url: `${SITE_URL}/events/${e.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const })),
    ...d.venueRows.map((v) => ({ url: `${SITE_URL}/venues/${v.slug}` })),
    ...d.seriesRows.map((s) => ({ url: `${SITE_URL}/series/${s.slug}` })),
    ...d.orgRows.map((o) => ({ url: `${SITE_URL}/organizers/${o.slug}` })),
  ];
}
