// Weekly email sign-up: saves the reader, then emails a confirm link (double opt-in).
import { SITE_URL } from "@/lib/data";
import { EMAIL_ON, frame, sendMail } from "@/lib/email";
import { fail, HttpError, json, rpc, SERVER_SECRET } from "@/lib/sb";

const OK_CITIES = ["jax", "staug", "gnv"], OK_CATS = ["gaming", "art", "music", "community"];

export async function POST(req: Request) {
  try {
    if (!EMAIL_ON || !SERVER_SECRET) throw new HttpError(503, "The weekly email starts soon. Check back in a few days!");
    const b = await req.json();
    if (b.website) return json({ ok: true });
    const cities = (Array.isArray(b.cities) ? b.cities : []).filter((c: string) => OK_CITIES.includes(c));
    const cats = (Array.isArray(b.cats) ? b.cats : []).filter((c: string) => OK_CATS.includes(c));
    const r = await rpc("subscribe", { p_secret: SERVER_SECRET, p_email: String(b.email ?? ""), p_cities: cities, p_cats: cats });
    if (r.confirmed) return json({ ok: true, already: true });
    const link = `${SITE_URL}/api/confirm?t=${r.token}`;
    await sendMail([{
      to: String(b.email).trim().toLowerCase(),
      subject: "Confirm your I Love GAAM weekly email",
      text: `Tap to confirm and you'll get the week's gaming, art and music events every Thursday morning:\n${link}\n\nDidn't sign up? Ignore this and you won't hear from us.`,
      html: frame("Confirm your weekly email", `<h1 style="margin:0 0 12px;font:900 28px/1.1 Impact,'Arial Black',sans-serif;text-transform:uppercase;">One tap and you're in</h1>
<p style="font-size:16px;line-height:1.5;margin:0 0 18px;">Confirm your email and every Thursday morning you'll get the week's gaming, art and music events around Jacksonville, St. Augustine and Gainesville.</p>
<p style="text-align:center;margin:22px 0;"><a href="${link}" style="display:inline-block;background:#111;color:#ffd400;font:900 17px/1 Impact,'Arial Black',sans-serif;letter-spacing:1px;text-transform:uppercase;text-decoration:none;padding:15px 28px;">Confirm my email</a></p>`,
        "Didn't sign up? Ignore this email and you won't hear from us again."),
    }]);
    return json({ ok: true });
  } catch (e) { return fail(e); }
}
