import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ANON_KEY, getWallData, IS_DEV_SITE, SITE_URL, SUPABASE, type WallData } from "@/lib/data";

// The wall's markup (header, street, layers). The wall script fills it in on the client.
const SHELL = readFileSync(join(process.cwd(), "src/lib/shell.html"), "utf8");

type Ev = WallData["events"][number];
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { timeZone: "America/New_York", weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

function ldEvent(e: Ev, d: WallData) {
  const v = d.venues[e.venue];
  return {
    "@context": "https://schema.org", "@type": "Event", name: e.title, description: e.sub || undefined,
    startDate: e.start, endDate: e.end ?? undefined, url: `${SITE_URL}/events/${e.slug}`, image: e.img,
    eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: e.venue, address: v?.addr || e.city },
    offers: e.price === "Free" ? { "@type": "Offer", price: 0, priceCurrency: "USD", url: e.ticket } : e.ticket ? { "@type": "Offer", url: e.ticket } : undefined,
  };
}

const row = (e: Ev) =>
  `<li><span></span><div><a class="lt" href="/events/${esc(e.slug)}">${esc(e.title)}</a><p class="meta">${esc(fmt(e.start))} · ${esc(e.venue)}, ${esc(e.city)}</p></div><span class="pr">${esc(e.price)}</span></li>`;

function listHtml(d: WallData) {
  return `<div class="list-inner"><h1>Gaming, art &amp; music events in Northeast Florida</h1><p class="lede">Every upcoming event on the wall in Jacksonville, Jax Beach, St. Augustine and Gainesville.</p><ol>${d.events.map(row).join("")}</ol></div>`;
}

// Server version of each detail page; the wall script swaps in the full designed version.
function pageHtml(path: string[], d: WallData): { html: string; ld: object | null; title: string; description: string } | null {
  const [kind, slug] = path;
  const back = `<div class="pg-top"><a class="back" href="/">← Back to the wall</a></div>`;
  if (kind === "events" && slug) {
    const e = [...d.events, ...d.past].find((x) => x.slug === slug);
    if (!e) return null;
    return {
      title: `${e.title} · ${e.city}`, description: `${fmt(e.start)} at ${e.venue}, ${e.city}. ${e.sub}`.trim(), ld: ldEvent(e, d),
      html: `<div class="pg">${back}<article class="paper"><h1>${esc(e.title)}</h1><p>${esc(fmt(e.start))}</p><p>${esc(e.venue)}, ${esc(e.city)} · ${esc(e.price)}</p><p>${esc(e.description)}</p>${e.ticket ? `<p><a class="btn pri" href="${esc(e.ticket)}">Get tickets</a></p>` : ""}</article></div>`,
    };
  }
  if (kind === "venues" && slug) {
    const v = d.venueRows.find((x) => x.slug === slug);
    if (!v) return null;
    const evs = d.events.filter((e) => e.venue === v.name);
    return {
      title: `${v.name} events`, description: `Upcoming gaming, art and music events at ${v.name}${v.city ? `, ${v.city}` : ""}.`,
      ld: { "@context": "https://schema.org", "@type": "Place", name: v.name, address: [v.address_line_1, v.city, v.state].filter(Boolean).join(", ") },
      html: `<div class="pg">${back}<header class="sign"><div class="kick">Venue</div><h1>${esc(v.name)}</h1><p>${esc([v.address_line_1, v.city].filter(Boolean).join(", "))}</p></header><div class="list-inner"><ol>${evs.map(row).join("")}</ol></div></div>`,
    };
  }
  if (kind === "series" && slug) {
    const s = d.seriesRows.find((x) => x.slug === slug);
    if (!s) return null;
    const evs = d.events.filter((e) => e.series === slug);
    return {
      title: s.title, description: `${s.title}: ${s.cadence ?? "recurring"} event in Northeast Florida.`, ld: null,
      html: `<div class="pg">${back}<header class="sign series"><div class="kick">Series</div><h1>${esc(s.title)}</h1>${s.cadence ? `<span class="cadence">${esc(s.cadence)}</span>` : ""}</header><div class="list-inner"><ol>${evs.map(row).join("")}</ol></div></div>`,
    };
  }
  if (kind === "organizers" && slug) {
    const o = d.orgRows.find((x) => x.slug === slug);
    if (!o) return null;
    const evs = d.events.filter((e) => e.organizer === slug);
    return {
      title: `${o.name} events`, description: `Upcoming events from ${o.name} on I Love GAAM.`,
      ld: { "@context": "https://schema.org", "@type": "Organization", name: o.name, url: o.website_url ?? undefined },
      html: `<div class="pg">${back}<header class="sign"><div class="kick">Organizer</div><h1>${esc(o.name)}</h1></header><div class="list-inner"><ol>${evs.map(row).join("")}</ol></div></div>`,
    };
  }
  return null;
}

const OPEN = new Set(["map", "my-wall", "share", "admin", "post", "email", "sign-in"]);
const DEFAULT_TITLE = "I Love GAAM: Gaming, Art & Music Events in Jacksonville, St. Augustine & Gainesville";
const DEFAULT_DESC = "Walk the wall: upcoming gaming, art and music events in Jacksonville, Jax Beach, St. Augustine and Gainesville, FL.";
const json = (x: unknown) => JSON.stringify(x).replace(/</g, "\\u003c");

export const revalidate = 300;

// Every wall address is served as one plain HTML document: real content for crawlers first, then the wall script.
export async function GET(_req: Request, ctx: RouteContext<"/[[...path]]">) {
  const { path = [] } = await ctx.params;
  if (path.length === 1 && ["events", "venues", "series", "organizers"].includes(path[0])) return Response.redirect(new URL("/", SITE_URL), 308);
  const d = await getWallData();
  let detail: ReturnType<typeof pageHtml> = null;
  if (path.length && !OPEN.has(path[0])) {
    detail = pageHtml(path, d);
    if (!detail) return new Response(`<!doctype html><meta charset="utf-8"><title>Not found · I Love GAAM</title><body style="background:#161616;color:#eee;font-family:monospace;padding:40px"><h1>Not on the wall</h1><p><a style="color:#ffd400" href="/">Back to the wall</a></p>`, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }
  const slim = (e: Ev) => { const { description: _d, cats: _c, id: _i, status: _s, source: _so, created: _cr, ...rest } = e; return rest; };
  const payload = { events: d.events.map(slim), past: d.past.map(slim), venues: d.venues, series: d.series, orgs: d.orgs, paper: d.paper };
  const ld = detail?.ld ?? {
    "@context": "https://schema.org", "@type": "ItemList",
    itemListElement: d.events.slice(0, 30).map((e, i) => ({ "@type": "ListItem", position: i + 1, item: ldEvent(e, d) })),
  };
  let shell = SHELL.replace('<div id="list" aria-live="polite"></div>', `<div id="list" aria-live="polite">${listHtml(d)}</div>`);
  if (detail) shell = shell.replace('<div id="page" hidden></div>', `<div id="page">${detail.html}</div>`);
  const title = detail ? `${detail.title} · I Love GAAM` : DEFAULT_TITLE;
  const desc = detail?.description ?? DEFAULT_DESC;
  const canonical = `${SITE_URL}/${path.join("/")}`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
${IS_DEV_SITE || path[0] === "admin" || path[0] === "sign-in" ? '<meta name="robots" content="noindex,nofollow">' : ""}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(canonical)}"><meta property="og:type" content="website">
<meta name="theme-color" content="#121212">
<link rel="preload" href="/fonts/permanent-marker-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/fonts.css">
<link rel="stylesheet" href="/wall.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body data-view="walk">
${shell}
<script type="application/ld+json" id="ld"></script>
<script id="__data" type="application/json">${json(payload)}</script>
<script>window.ILG=${json({ sb: SUPABASE, anon: ANON_KEY })}</script>
<script src="/wall.js" defer></script>
</body>
</html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" } });
}
