// Tiny branded page for email links (confirm / unsubscribe).
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
export function notice(title: string, body: string, status = 200) {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} · I Love GAAM</title><link rel="stylesheet" href="/fonts.css"></head>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#161616;color:#111;font-family:'Special Elite',Georgia,serif;padding:20px;box-sizing:border-box">
<main style="max-width:460px;background:#f4efe4;padding:30px 28px;transform:rotate(-1deg);box-shadow:0 10px 30px #000a">
<div style="display:inline-block;background:#ffd400;font:400 20px/1 Anton,Impact,sans-serif;padding:6px 12px;transform:rotate(-2deg)">I &#9829; GAAM</div>
<h1 style="font:400 34px/1.05 Anton,Impact,sans-serif;text-transform:uppercase;margin:16px 0 10px">${esc(title)}</h1>
<p style="font-size:17px;line-height:1.5;margin:0 0 20px">${esc(body)}</p>
<a href="/" style="display:inline-block;background:#111;color:#ffd400;font:400 18px/1 Anton,Impact,sans-serif;text-transform:uppercase;text-decoration:none;padding:12px 20px">Walk the wall →</a></main></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}
