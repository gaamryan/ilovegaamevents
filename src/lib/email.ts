// Sends email through Resend. Off until RESEND_API_KEY and EMAIL_FROM are set on Vercel.
export const EMAIL_ON = !!(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
const FROM = process.env.EMAIL_FROM ?? "";

export type Mail = { to: string; subject: string; html: string; text: string; headers?: Record<string, string> };

export async function sendMail(mails: Mail[]) {
  if (!EMAIL_ON) throw new Error("Email is switched off on this site (RESEND_API_KEY / EMAIL_FROM not set)");
  const sent: string[] = [];
  for (let i = 0; i < mails.length; i += 100) {
    const batch = mails.slice(i, i + 100).map((m) => ({ from: FROM, to: [m.to], subject: m.subject, html: m.html, text: m.text, headers: m.headers }));
    const res = await fetch("https://api.resend.com/emails/batch", {
      method: "POST", headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify(batch),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 200)}`);
    sent.push(...batch.map((b) => b.to[0]));
  }
  return sent;
}

export const escHtml = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// The I Love GAAM email frame: black wall, yellow tape, white paper card.
export function frame(title: string, body: string, footer: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark light"><title>${escHtml(title)}</title></head>
<body style="margin:0;padding:0;background:#161616;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#161616;padding:28px 12px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
<tr><td style="padding:0 0 14px;text-align:center;"><span style="display:inline-block;background:#ffd400;color:#111;font:900 22px/1 Impact,'Arial Black',sans-serif;letter-spacing:1px;padding:8px 16px;transform:rotate(-2deg);">I &#9829; GAAM</span>
<div style="font:700 11px/1.4 'Courier New',monospace;letter-spacing:2px;text-transform:uppercase;color:#a3a3a3;margin-top:10px;">Gaming · Art · Music around Jax, St. Aug &amp; Gainesville</div></td></tr>
<tr><td style="background:#f4efe4;border-radius:6px;padding:26px 24px;font-family:Georgia,'Times New Roman',serif;color:#111;">${body}</td></tr>
<tr><td style="padding:16px 8px;text-align:center;font:12px/1.6 'Courier New',monospace;color:#8a8a8a;">${footer}<br>I Love GAAM is a GAAM Good project · Jacksonville, FL</td></tr>
</table></td></tr></table></body></html>`;
}
