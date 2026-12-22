// Review queue data: pending events shaped like the wall's posters, plus the checks the reviewer sees.
import { EVENT_COLS, shapeAll } from "@/lib/data";
import { rest, type Row } from "@/lib/sb";

export async function pendingQueue(token: string) {
  const [events, cats, venues, orgs, series] = await Promise.all([
    rest(`events?select=${EVENT_COLS},submissions(email,note,wants_email,repeat)&status=eq.pending&order=start_time`, { token }),
    rest(`categories?select=id,slug,name`, { token }),
    rest(`venues?select=id,slug,name,area,address_line_1,city,state,latitude,longitude,map_url,created_at`, { token }),
    rest(`organizers?select=id,slug,name,website_url,logo_url`, { token }),
    rest(`series?select=id,slug,title,cadence,notes,venue_id,organizer_id,image_url`, { token }),
  ]);
  const shaped = shapeAll(events, cats, venues, orgs, series);
  const all = [...shaped.events, ...shaped.past];
  // Possible duplicates: an approved event with the same title on the same day.
  const days = [...new Set(events.map((e: Row) => String(e.start_time).slice(0, 10)))];
  const approved: Row[] = days.length
    ? await rest(`events?select=id,title,start_time,slug&status=eq.approved&start_time=gte.${days[0]}T00:00:00Z&order=start_time&limit=2000`, { token })
    : [];
  const venueById = new Map<string, Row>(venues.map((v: Row) => [v.id, v]));
  return events.map((raw: Row) => {
    const e = all.find((x) => x.id === raw.id)!;
    const v = venueById.get(raw.venue_id);
    const sub = Array.isArray(raw.submissions) ? raw.submissions[0] : raw.submissions;
    const checks: [string, string][] = [];
    const dupe = approved.find((a) => a.title.toLowerCase() === raw.title.toLowerCase() && String(a.start_time).slice(0, 10) === String(raw.start_time).slice(0, 10));
    checks.push(dupe ? ["warn", `Possible duplicate of an approved event: /events/${dupe.slug}`] : ["", "No duplicate found"]);
    if (!v) checks.push(["warn", "No venue set"]);
    else if (v.created_at && Date.now() - new Date(v.created_at).getTime() < 2 * 864e5) checks.push(["warn", `New venue "${v.name}": check the address`]);
    else checks.push(["", `Venue matched: ${v.name}`]);
    if (!raw.end_time) checks.push(["warn", "No end time"]);
    if (!raw.image_url) checks.push(["warn", "No image: the wall draws a poster for it"]);
    if (!raw.description || raw.description.length < 20) checks.push(["warn", "Short or missing description"]);
    if (new Date(raw.start_time).getTime() < Date.now()) checks.push(["warn", "This date has already passed"]);
    const source = raw.source === "submission"
      ? `Submitted on ilovegaam.com${sub?.email ? ` by ${sub.email}` : ""}`
      : `Scouted · ${raw.source ?? "manual"}`;
    return { ...e, pending: true, source, source_url: raw.source_url ?? undefined, checks, note: sub?.note ?? undefined, repeat: sub?.repeat ?? undefined, wantsEmail: !!sub?.wants_email };
  });
}
