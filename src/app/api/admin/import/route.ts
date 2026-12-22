// "Import from a link": reads an event page's schema.org Event data (most ticketing sites publish it)
// and falls back to its share tags. Replaces the old Lovable-AI importer; no AI needed for these pages.
import { fail, HttpError, json, requireAdmin, type Row } from "@/lib/sb";

const pick = (html: string, prop: string) =>
  html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]*content=["']([^"']*)["']`, "i"))?.[1] ??
  html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${prop}["']`, "i"))?.[1];
const decode = (s?: string) => s?.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();

function findEvent(node: unknown): Row | null {
  if (!node || typeof node !== "object") return null;
  if (Array.isArray(node)) { for (const n of node) { const f = findEvent(n); if (f) return f; } return null; }
  const o = node as Row; const t = o["@type"];
  if ((Array.isArray(t) ? t : [t]).some((x) => typeof x === "string" && /Event$/.test(x))) return o;
  return findEvent(o["@graph"]) ?? null;
}

export async function POST(req: Request) {
  try {
    await requireAdmin(req);
    const { url } = await req.json();
    let u: URL;
    try { u = new URL(url); } catch { throw new HttpError(400, "That isn't a link"); }
    if (!/^https?:$/.test(u.protocol) || /^(localhost|127\.|10\.|192\.168\.|169\.254\.|\[)/.test(u.hostname)) throw new HttpError(400, "That link can't be read");
    const res = await fetch(u, { headers: { "User-Agent": "Mozilla/5.0 (compatible; ilovegaam-importer; +https://ilovegaam.com)", Accept: "text/html" }, redirect: "follow", signal: AbortSignal.timeout(12000) });
    if (!res.ok) throw new HttpError(502, `The page answered ${res.status}`);
    const html = (await res.text()).slice(0, 3_000_000);
    let ev: Row | null = null;
    for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      try { ev = findEvent(JSON.parse(m[1].trim())); } catch { /* skip bad blocks */ }
      if (ev) break;
    }
    const loc = Array.isArray(ev?.location) ? ev!.location[0] : ev?.location;
    const addr = typeof loc?.address === "string" ? { streetAddress: loc.address } : loc?.address ?? {};
    const offers = Array.isArray(ev?.offers) ? ev!.offers : ev?.offers ? [ev.offers] : [];
    const prices = offers.flatMap((o: Row) => [o.price, o.lowPrice, o.highPrice]).map(Number).filter((n: number) => !isNaN(n));
    const img = Array.isArray(ev?.image) ? ev!.image[0] : typeof ev?.image === "object" ? ev?.image?.url : ev?.image;
    const out = {
      title: decode(ev?.name ?? pick(html, "og:title") ?? html.match(/<title>([^<]*)/i)?.[1]),
      description: decode(ev?.description ?? pick(html, "og:description") ?? pick(html, "description"))?.slice(0, 1500),
      start: ev?.startDate ?? null, end: ev?.endDate ?? null,
      venue: decode(loc?.name), address: decode(addr.streetAddress), city: decode(addr.addressLocality), postal: decode(addr.postalCode),
      image: decode(img ?? pick(html, "og:image")), ticket: offers[0]?.url ?? u.toString(), source_url: u.toString(),
      price_min: prices.length ? Math.min(...prices) : null, price_max: prices.length ? Math.max(...prices) : null,
      is_free: prices.length ? Math.max(...prices) === 0 : /\bfree\b/i.test(ev?.isAccessibleForFree ? "free" : ""),
      found: ev ? "event data" : "share tags only (check the date and venue)",
    };
    return json(out);
  } catch (e) { return fail(e); }
}
