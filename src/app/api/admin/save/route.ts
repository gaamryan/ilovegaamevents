// Admin adds an event (from the importer or by hand). Creates the venue if it's new.
import { revalidateTag } from "next/cache";
import { fail, HttpError, json, requireAdmin, rest } from "@/lib/sb";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x";
const CAT: Record<string, string> = { gaming: "nerds-gaming", art: "arts-culture", music: "music", tabletop: "table-top", video: "video-games" };

export async function POST(req: Request) {
  try {
    const token = await requireAdmin(req);
    const f = await req.json();
    const title = String(f.title ?? "").trim().slice(0, 120);
    if (!title || !f.start) throw new HttpError(400, "Title and start are required");
    const start = new Date(f.start), end = f.end ? new Date(f.end) : null;
    if (isNaN(start.getTime())) throw new HttpError(400, "Check the start date");
    let venueId: string | null = null;
    const vname = String(f.venue ?? "").trim();
    if (vname) {
      const [hit] = await rest(`venues?select=id&name=ilike.${encodeURIComponent(vname.replace(/[%_*]/g, ""))}&limit=1`, { token });
      if (hit) venueId = hit.id;
      else {
        let slug = slugify(vname);
        const [taken] = await rest(`venues?select=id&slug=eq.${slug}`, { token });
        if (taken) slug += "-" + crypto.randomUUID().slice(0, 4);
        const [v] = await rest("venues", { method: "POST", token, headers: { Prefer: "return=representation" },
          body: JSON.stringify({ slug, name: vname, address_line_1: f.address || null, city: f.city || "Jacksonville", state: "FL", postal_code: f.postal || null }) });
        venueId = v.id;
      }
    }
    const [cat] = await rest(`categories?select=id&slug=eq.${CAT[f.cat] ?? "nerds-gaming"}`, { token });
    const id = crypto.randomUUID();
    const status = f.status === "pending" ? "pending" : "approved";
    await rest("events", { method: "POST", token, body: JSON.stringify({
      id, slug: `${slugify(title)}-${id.slice(0, 8)}`, title, description: f.description || null,
      start_time: start.toISOString(), end_time: end && !isNaN(end.getTime()) ? end.toISOString() : null,
      venue_id: venueId, category_id: cat?.id ?? null, image_url: f.image || null, ticket_url: f.ticket || null,
      price_min: f.is_free ? null : f.price_min ?? null, price_max: f.is_free ? null : f.price_max ?? null,
      is_free: !!f.is_free, pricing_at_site: !f.is_free && f.price_min == null,
      status, approved_at: status === "approved" ? new Date().toISOString() : null,
      source: "manual", source_url: f.source_url || null,
    }) });
    if (cat) await rest("event_categories", { method: "POST", token, body: JSON.stringify({ event_id: id, category_id: cat.id }) });
    try { revalidateTag("ilovegaam", "max"); } catch { /* refreshes within 5 minutes */ }
    return json({ ok: true, slug: `${slugify(title)}-${id.slice(0, 8)}`, status });
  } catch (e) { return fail(e); }
}
