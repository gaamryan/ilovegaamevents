// Approve or reject a pending event. Approving tells the submitter (if they asked) once email is on.
import { revalidateTag } from "next/cache";
import { SITE_URL, ANON_KEY, SUPABASE } from "@/lib/data";
import { EMAIL_ON, escHtml, frame, sendMail } from "@/lib/email";
import { fail, HttpError, json, requireAdmin, rest } from "@/lib/sb";

export async function POST(req: Request) {
  try {
    const token = await requireAdmin(req);
    const { id, action, paper } = await req.json();
    if (!id || !["approve", "reject"].includes(action)) throw new HttpError(400, "Bad request");
    const paperStyle = ["fresh", "worn", "battered"].includes(paper) ? paper : null;
    const me = await fetch(`${SUPABASE}/auth/v1/user`, { headers: { apikey: ANON_KEY, Authorization: `Bearer ${token}` } }).then((r) => r.json());
    const patch = action === "approve"
      ? { status: "approved", approved_at: new Date().toISOString(), approved_by: me?.id ?? null, paper_style: paperStyle, updated_at: new Date().toISOString() }
      : { status: "rejected", updated_at: new Date().toISOString() };
    const [ev] = await rest(`events?id=eq.${encodeURIComponent(id)}&select=id,slug,title,start_time,submissions(email,wants_email,notified_at)`, {
      method: "PATCH", body: JSON.stringify(patch), token, headers: { Prefer: "return=representation" },
    });
    if (!ev) throw new HttpError(404, "Event not found");
    try { revalidateTag("ilovegaam", "max"); } catch { /* cache refreshes within 5 minutes anyway */ }
    let emailed = false;
    const sub = Array.isArray(ev.submissions) ? ev.submissions[0] : ev.submissions;
    if (action === "approve" && EMAIL_ON && sub?.wants_email && !sub.notified_at && sub.email) {
      const url = `${SITE_URL}/events/${ev.slug}`;
      await sendMail([{
        to: sub.email,
        subject: `Your event is on the wall: ${ev.title}`,
        text: `Good news! "${ev.title}" is approved and pasted up on I Love GAAM.\n\nSee it and share it: ${url}\n\nThanks for posting.`,
        html: frame("Your event is on the wall", `<h1 style="margin:0 0 12px;font:900 28px/1.1 Impact,'Arial Black',sans-serif;text-transform:uppercase;">You're on the wall!</h1>
<p style="font-size:16px;line-height:1.5;margin:0 0 18px;">Good news: <b>${escHtml(ev.title)}</b> is approved and pasted up on I Love GAAM, the wall of gaming, art and music events around Jacksonville, St. Augustine and Gainesville.</p>
<p style="text-align:center;margin:22px 0;"><a href="${url}" style="display:inline-block;background:#111;color:#ffd400;font:900 17px/1 Impact,'Arial Black',sans-serif;letter-spacing:1px;text-transform:uppercase;text-decoration:none;padding:15px 28px;">See your poster</a></p>
<p style="font-size:14px;line-height:1.5;color:#444;margin:0;">Share that link anywhere: it shows your poster as the preview.</p>`,
          "You're getting this because you posted an event and asked to hear when it went live."),
      }]);
      await rest(`submissions?event_id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ notified_at: new Date().toISOString() }), token });
      emailed = true;
    }
    return json({ ok: true, slug: ev.slug, emailed });
  } catch (e) { return fail(e); }
}
