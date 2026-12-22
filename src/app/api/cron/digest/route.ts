// Vercel cron, Thursdays 9am Eastern: sends the weekly email to confirmed readers.
import { digestMail, forReader, weekEvents } from "@/lib/digest";
import { EMAIL_ON, sendMail, type Mail } from "@/lib/email";
import { fail, json, rpc, SERVER_SECRET } from "@/lib/sb";

export const maxDuration = 60;

export async function GET(req: Request) {
  try {
    const cron = process.env.CRON_SECRET;
    if (!cron || req.headers.get("authorization") !== `Bearer ${cron}`) return json({ error: "Not allowed" }, 401);
    if (!EMAIL_ON || !SERVER_SECRET) return json({ skipped: "email is switched off" });
    const readers: { email: string; cities: string[]; cats: string[]; token: string }[] = await rpc("digest_recipients", { p_secret: SERVER_SECRET });
    const events = await weekEvents();
    const mails: Mail[] = [], tokens: string[] = [];
    for (const r of readers) {
      const evs = forReader(events, r.cities, r.cats);
      if (!evs.length) continue;
      mails.push(digestMail(r.email, r.token, evs, r.cities, r.cats)); tokens.push(r.token);
    }
    if (mails.length) { await sendMail(mails); await rpc("mark_sent", { p_secret: SERVER_SECRET, p_tokens: tokens }); }
    return json({ readers: readers.length, sent: mails.length, events: events.length });
  } catch (e) { return fail(e); }
}
