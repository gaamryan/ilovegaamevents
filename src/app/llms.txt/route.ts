import { getWallData, SITE_URL } from "@/lib/data";

export const revalidate = 3600;

// Plain-text summary of upcoming events for AI tools and other simple readers.
export async function GET() {
  const d = await getWallData();
  const lines = d.events.map((e) => `- ${e.title} (${new Date(e.start).toLocaleDateString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric", weekday: "short" })}, ${e.venue}, ${e.city}, ${e.price}): ${SITE_URL}/events/${e.slug}`);
  const body = `# I Love GAAM\n\n> Upcoming gaming, art and music events in Jacksonville, Jax Beach, St. Augustine and Gainesville, Florida. Run by GAAM Good, a Jacksonville nonprofit.\n\n## Upcoming events\n${lines.join("\n")}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
