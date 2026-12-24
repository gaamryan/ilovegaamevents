// Reads the public ilovegaam data (gaam-sites Supabase, schema `ilovegaam`) and shapes it for the wall.
// Only approved events are readable with the public key (row level security), so nothing private can leak here.

const SUPABASE_URL = process.env.SUPABASE_URL ?? "https://xbqfytymtoyurlrilpsi.supabase.co";
const ANON = process.env.SUPABASE_ANON_KEY ?? "";
export const SITE_URL = process.env.SITE_URL ?? "https://dev.ilovegaam.com";
export const IS_DEV_SITE = process.env.SITE_ENV !== "production";

export type Row = Record<string, any>;
export const SUPABASE = SUPABASE_URL;
export const ANON_KEY = ANON;

async function q(path: string): Promise<Row[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: ANON, Authorization: `Bearer ${ANON}`, "Accept-Profile": "ilovegaam" },
    next: { revalidate: 300, tags: ["ilovegaam"] },
  });
  if (!res.ok) throw new Error(`ilovegaam data ${res.status} for ${path.split("?")[0]}`);
  return res.json();
}

// The wall groups everything into four lanes; categories map onto them.
const LANE: Record<string, "gaming" | "art" | "music" | "community"> = {
  "nerds-gaming": "gaming", "video-games": "gaming", "table-top": "gaming", tech: "gaming",
  "arts-culture": "art", cosplay: "art", comedy: "art",
  music: "music", nightlife: "music",
};
const TPL_BY_LANE: Record<string, string[]> = {
  gaming: ["fight", "pixel", "bracket", "comic", "swiss"],
  art: ["gallery", "riso", "ransom", "community", "swiss"],
  music: ["gig", "stack", "xerox", "letterpress", "riso"],
  community: ["community", "stack", "swiss", "gallery"],
};
const PALETTE = ["#ff5a36", "#ffd400", "#b6ff3b", "#7ee081", "#22d3ee", "#2a6f97", "#a855f7", "#ff48b0", "#e11d2a", "#c8102e", "#0f3b4a", "#00b4a6"];
const CITY_NORM: Record<string, string> = {
  jacksonville: "Jacksonville", "jacksonville beach": "Jax Beach", "jax beach": "Jax Beach", "neptune beach": "Jax Beach",
  "atlantic beach": "Jax Beach", "st. augustine": "St. Augustine", "saint augustine": "St. Augustine", "st augustine": "St. Augustine",
  gainesville: "Gainesville",
};

const CITY_CENTER: Record<string, [number, number]> = {
  Jacksonville: [30.32, -81.66], "Jax Beach": [30.29, -81.39], "St. Augustine": [29.894, -81.314], Gainesville: [29.651, -82.325],
};

function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function firstSentence(t?: string | null) {
  if (!t) return "";
  const clean = t.replace(/\s+/g, " ").trim();
  const m = clean.match(/^(.{20,160}?[.!?])(\s|$)/);
  return (m ? m[1] : clean.slice(0, 140)).trim();
}
function price(e: Row) {
  if (e.is_free) return "Free";
  const f = (n: number) => `$${Number(n) % 1 ? Number(n).toFixed(2) : Number(n)}`;
  if (e.price_min != null && e.price_max != null && Number(e.price_max) > Number(e.price_min)) return `${f(e.price_min)}–${f(e.price_max)}`;
  if (e.price_min != null) return f(e.price_min);
  if (e.pricing_at_site) return "See site";
  return "See details";
}

export type WallData = Awaited<ReturnType<typeof getWallData>>;

export async function getWallData() {
  const since = new Date(Date.now() - 90 * 864e5).toISOString();
  const [events, cats, venues, orgs, series, paper] = await Promise.all([
    q(`events?select=${EVENT_COLS}&start_time=gte.${since}&order=start_time`),
    q(`categories?select=id,slug,name`),
    q(`venues?select=id,slug,name,area,address_line_1,city,state,latitude,longitude,map_url`),
    q(`organizers?select=id,slug,name,website_url,logo_url`),
    q(`series?select=id,slug,title,cadence,notes,venue_id,organizer_id,image_url`),
    q(`settings?select=value&key=eq.paper`),
  ]);
  return { ...shapeAll(events, cats, venues, orgs, series), paper: (paper[0]?.value?.mode ?? "random") as string };
}

export const EVENT_COLS = "id,slug,title,description,start_time,end_time,venue_id,organizer_id,series_id,category_id,image_url,ticket_url,source_url,source,status,price_min,price_max,is_free,pricing_at_site,featured,featured_order,poster_style,poster_colors,paper_style,created_at,event_categories(categories(slug))";

// Shapes database rows into what the wall script draws (also used for the admin review queue).
export function shapeAll(events: Row[], cats: Row[], venues: Row[], orgs: Row[], series: Row[]) {
  const catById = new Map(cats.map((c) => [c.id, c.slug]));
  const venueById = new Map(venues.map((v) => [v.id, v]));
  const orgById = new Map(orgs.map((o) => [o.id, o]));
  const seriesById = new Map(series.map((s) => [s.id, s]));
  const now = Date.now();

  const shaped = events.map((e) => {
    const v = venueById.get(e.venue_id);
    const slugs: string[] = [catById.get(e.category_id), ...(e.event_categories ?? []).map((x: Row) => x.categories?.slug)].filter(Boolean);
    const lane = slugs.map((s) => LANE[s]).find(Boolean) ?? "community";
    const h = hash(e.slug);
    const tpl = e.poster_style ?? (e.image_url ? "flyer" : TPL_BY_LANE[lane][h % TPL_BY_LANE[lane].length]);
    const [c1, c2] = e.poster_colors?.length ? e.poster_colors : [PALETTE[h % PALETTE.length], PALETTE[(h >> 4) % PALETTE.length]];
    const city = CITY_NORM[(v?.city ?? "").toLowerCase().trim()] ?? v?.city ?? "Jacksonville";
    return {
      slug: e.slug, title: e.title, sub: firstSentence(e.description), description: e.description ?? "",
      start: e.start_time, end: e.end_time, cat: lane, cats: slugs, city,
      venue: v?.name ?? "Venue TBA", area: v?.area ?? v?.city ?? "", price: price(e),
      tpl, c1, c2, img: e.image_url ?? undefined, featured: !!e.featured, pickOrder: (e.featured_order ?? undefined) as number | undefined, paper: (e.paper_style ?? undefined) as string | undefined,
      ticket: e.ticket_url ?? undefined, source_url: e.source_url ?? undefined,
      series: seriesById.get(e.series_id)?.slug, organizer: orgById.get(e.organizer_id)?.slug,
      id: e.id as string, status: e.status as string | undefined, source: e.source as string | undefined, created: e.created_at as string | undefined,
    };
  });

  // Maps keyed the way the wall script expects them (venue name, series title, organizer slug).
  const venueMap: Record<string, Row> = {};
  for (const v of venues) {
    venueMap[v.name] = {
      slug: v.slug, addr: [v.address_line_1, v.city].filter(Boolean).join(", "), type: "Venue",
      // Venues without coordinates sit at their city's center so the map and mini-maps still work.
      lat: v.latitude != null ? Number(v.latitude) : (CITY_CENTER[CITY_NORM[(v.city ?? "").toLowerCase().trim()] ?? "Jacksonville"] ?? CITY_CENTER.Jacksonville)[0],
      lng: v.longitude != null ? Number(v.longitude) : (CITY_CENTER[CITY_NORM[(v.city ?? "").toLowerCase().trim()] ?? "Jacksonville"] ?? CITY_CENTER.Jacksonville)[1],
      about: "", map: v.map_url ?? undefined,
    };
  }
  const seriesMap: Record<string, Row> = {};
  for (const s of series) seriesMap[s.title] = { slug: s.slug, org: orgById.get(s.organizer_id)?.slug, cadence: s.cadence ?? "Recurring" };
  const orgMap: Record<string, Row> = {};
  for (const o of orgs) {
    orgMap[o.slug] = { name: o.name, about: "", url: o.website_url ?? undefined, titles: series.filter((s) => s.organizer_id === o.id).map((s) => s.title) };
  }

  return {
    events: shaped.filter((e) => new Date(e.end ?? e.start).getTime() >= now - 6 * 3600e3),
    past: shaped.filter((e) => new Date(e.end ?? e.start).getTime() < now - 6 * 3600e3),
    venues: venueMap, series: seriesMap, orgs: orgMap,
    venueRows: venues, orgRows: orgs, seriesRows: series,
  };
}
