// Paper styles: one setting for the whole wall, plus an optional lock per event.
import { revalidateTag } from "next/cache";
import { fail, HttpError, json, requireAdmin, rest, type Row } from "@/lib/sb";

const PAPERS = ["fresh", "worn", "battered"];

export async function GET(req: Request) {
  try {
    const token = await requireAdmin(req);
    const [[setting], events] = await Promise.all([
      rest("settings?select=value&key=eq.paper", { token }),
      rest("events?select=slug,paper_style&paper_style=not.is.null", { token }),
    ]);
    return json({ mode: setting?.value?.mode ?? "random", locked: Object.fromEntries(events.map((e: Row) => [e.slug, e.paper_style])) });
  } catch (e) { return fail(e); }
}

export async function POST(req: Request) {
  try {
    const token = await requireAdmin(req);
    const b = await req.json();
    if ("mode" in b) {
      if (!["random", ...PAPERS].includes(b.mode)) throw new HttpError(400, "Unknown paper style");
      await rest("settings?on_conflict=key", { method: "POST", token, headers: { Prefer: "resolution=merge-duplicates" }, body: JSON.stringify({ key: "paper", value: { mode: b.mode } }) });
    } else {
      if (!b.slug || (b.paper && !PAPERS.includes(b.paper))) throw new HttpError(400, "Bad request");
      const [hit] = await rest(`events?slug=eq.${encodeURIComponent(b.slug)}&select=slug`, {
        method: "PATCH", token, headers: { Prefer: "return=representation" }, body: JSON.stringify({ paper_style: b.paper || null }),
      });
      if (!hit) throw new HttpError(404, "Event not found");
    }
    try { revalidateTag("ilovegaam", "max"); } catch { /* cache refreshes within 5 minutes anyway */ }
    return json({ ok: true });
  } catch (e) { return fail(e); }
}
