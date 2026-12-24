// Staff pick order. Picks without a number go up by date; numbered picks (featured_order 1, 2, 3…) go first.
import { revalidateTag } from "next/cache";
import { fail, HttpError, json, requireAdmin, rest, type Row } from "@/lib/sb";

const upcomingPicks = () => `featured=is.true&status=eq.approved&start_time=gte.${new Date(Date.now() - 864e5).toISOString()}`;

export async function GET(req: Request) {
  try {
    const token = await requireAdmin(req);
    const rows = await rest(`events?select=slug,featured_order&${upcomingPicks()}&order=start_time`, { token });
    return json({ picks: rows.map((e: Row) => ({ slug: e.slug, order: e.featured_order })) });
  } catch (e) { return fail(e); }
}

// Body: { order: [slug, …] }, the full list of numbered picks. Every other upcoming pick goes back to automatic.
export async function POST(req: Request) {
  try {
    const token = await requireAdmin(req);
    const { order } = await req.json();
    if (!Array.isArray(order) || new Set(order).size !== order.length) throw new HttpError(400, "Bad request");
    const rows: Row[] = await rest(`events?select=slug,featured_order&${upcomingPicks()}`, { token });
    if (order.some((s) => !rows.some((r) => r.slug === s))) throw new HttpError(409, "The staff picks changed. Reload this page and try again.");
    for (const r of rows) {
      const want = order.includes(r.slug) ? order.indexOf(r.slug) + 1 : null;
      if (r.featured_order !== want) await rest(`events?slug=eq.${encodeURIComponent(r.slug)}`, { method: "PATCH", token, body: JSON.stringify({ featured_order: want }) });
    }
    try { revalidateTag("ilovegaam", "max"); } catch { /* cache refreshes within 5 minutes anyway */ }
    return json({ ok: true });
  } catch (e) { return fail(e); }
}
