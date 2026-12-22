// The weekly email: next 7 days of approved events, filtered by each reader's cities and lanes.
import { getWallData, SITE_URL } from "@/lib/data";
import { escHtml, frame, type Mail } from "@/lib/email";

type Ev = Awaited<ReturnType<typeof getWallData>>["events"][number];
const CITY_KEY: Record<string, string> = { Jacksonville: "jax", "Jax Beach": "jax", "St. Augustine": "staug", Gainesville: "gnv" };
const fmtDay = (d: Date) => d.toLocaleDateString("en-US", { timeZone: "America/New_York", weekday: "long", month: "short", day: "numeric" });
const fmtTime = (d: Date) => d.toLocaleTimeString("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" }).replace(":00", "");

export async function weekEvents() {
  const d = await getWallData();
  const now = Date.now(), week = now + 7 * 864e5;
  return d.events.filter((e) => { const t = new Date(e.start).getTime(); return t >= now - 3 * 3600e3 && t < week; });
}

export function forReader(events: Ev[], cities: string[], cats: string[]) {
  return events.filter((e) => (!cities.length || cities.includes(CITY_KEY[e.city] ?? "jax")) && (!cats.length || cats.includes(e.cat)));
}

export function digestMail(to: string, token: string, evs: Ev[], cities: string[], cats: string[]): Mail {
  const unsub = `${SITE_URL}/api/unsubscribe?t=${token}`;
  const hero = [...evs.filter((e) => e.featured), ...evs].filter((e, i, a) => a.indexOf(e) === i).slice(0, 3);
  const days = new Map<string, Ev[]>();
  for (const e of evs) { const k = fmtDay(new Date(e.start)); if (!days.has(k)) days.set(k, []); days.get(k)!.push(e); }
  const link = (e: Ev) => `${SITE_URL}/events/${e.slug}`;
  const heroHtml = hero.map((e) => `<td width="33%" valign="top" style="padding:0 6px;">
    <a href="${link(e)}" style="text-decoration:none;color:#111;">${e.img && /^https:/.test(e.img) ? `<img src="${escHtml(e.img)}" alt="${escHtml(e.title)}" width="160" style="display:block;width:100%;max-width:160px;border:0;margin:0 auto 6px;">` : `<div style="background:${escHtml(e.c1)};color:#111;font:900 15px/1.1 Impact,'Arial Black',sans-serif;text-transform:uppercase;padding:26px 8px;text-align:center;">${escHtml(e.title)}</div>`}
    <b style="font:700 13px/1.3 Georgia,serif;">${escHtml(e.title)}</b><br><span style="font:12px/1.4 'Courier New',monospace;color:#555;">${escHtml(fmtDay(new Date(e.start)).split(",")[0])} · ${escHtml(e.city)}</span></a></td>`).join("");
  const list = [...days].map(([day, l]) => `<h3 style="margin:22px 0 8px;font:900 18px/1 Impact,'Arial Black',sans-serif;text-transform:uppercase;border-bottom:3px solid #111;padding-bottom:4px;">${escHtml(day)}</h3>` +
    l.map((e) => `<p style="margin:0 0 10px;font-size:15px;line-height:1.4;"><a href="${link(e)}" style="color:#111;font-weight:700;">${escHtml(e.title)}</a><br><span style="font:13px/1.4 'Courier New',monospace;color:#555;">${escHtml(fmtTime(new Date(e.start)))} · ${escHtml(e.venue)}, ${escHtml(e.city)} · ${escHtml(e.price)}</span></p>`).join("")).join("");
  const following = [cities.length ? cities.map((c) => ({ jax: "Jacksonville", staug: "St. Augustine", gnv: "Gainesville" })[c] ?? c).join(", ") : "every city",
    cats.length ? cats.map((c) => c[0].toUpperCase() + c.slice(1)).join(", ") : "everything"].join(" · ");
  const subject = `This week on the wall: ${hero.slice(0, 2).map((e) => e.title).join(", ")}${evs.length > 2 ? ` + ${evs.length - 2} more` : ""}`.slice(0, 140);
  const html = frame(subject, `<h1 style="margin:0 0 6px;font:900 30px/1 Impact,'Arial Black',sans-serif;text-transform:uppercase;">Fresh posters this week</h1>
<p style="margin:0 0 18px;font:14px/1.4 'Courier New',monospace;color:#555;">${evs.length} event${evs.length === 1 ? "" : "s"} pasted up for the next 7 days</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${heroHtml}</tr></table>${list}
<p style="text-align:center;margin:28px 0 6px;"><a href="${SITE_URL}/" style="display:inline-block;background:#111;color:#ffd400;font:900 16px/1 Impact,'Arial Black',sans-serif;letter-spacing:1px;text-transform:uppercase;text-decoration:none;padding:14px 24px;">Walk the whole wall</a></p>
<p style="text-align:center;margin:10px 0 0;font:13px/1.4 'Courier New',monospace;"><a href="${SITE_URL}/post" style="color:#111;">Got an event? Paste it up →</a></p>`,
    `You get this because you follow ${escHtml(following)} on I Love GAAM. <a href="${unsub}" style="color:#ffd400;">Unsubscribe</a>`);
  const text = `${subject}\n\n` + [...days].map(([day, l]) => `${day.toUpperCase()}\n` + l.map((e) => `- ${e.title}: ${fmtTime(new Date(e.start))}, ${e.venue}, ${e.city} (${e.price})\n  ${link(e)}`).join("\n")).join("\n\n") + `\n\nWalk the wall: ${SITE_URL}/\nUnsubscribe: ${unsub}`;
  return { to, subject, html, text, headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } };
}
