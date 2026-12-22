// Small Supabase REST helpers for the site's server routes (gaam-sites, schema ilovegaam).
// No service key: public calls use the anon key, admin calls use the signed-in admin's own token
// (row level security lets ilovegaam.admins see and change everything).
import { ANON_KEY, SUPABASE } from "@/lib/data";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Row = Record<string, any>;

export class HttpError extends Error { constructor(public status: number, message: string) { super(message); } }

export async function rest(path: string, init: RequestInit & { token?: string } = {}) {
  const { token, headers, ...rest } = init;
  const res = await fetch(`${SUPABASE}/rest/v1/${path}`, {
    ...rest,
    cache: "no-store",
    headers: {
      apikey: ANON_KEY, Authorization: `Bearer ${token ?? ANON_KEY}`,
      "Accept-Profile": "ilovegaam", "Content-Profile": "ilovegaam", "Content-Type": "application/json",
      ...(headers as Record<string, string> | undefined),
    },
  });
  const text = await res.text();
  const body = text ? JSON.parse(text) : null;
  if (!res.ok) throw new HttpError(res.status, body?.message ?? `Database error ${res.status}`);
  return body;
}

export const rpc = (fn: string, args: Row, token?: string) => rest(`rpc/${fn}`, { method: "POST", body: JSON.stringify(args), token });

// Checks the bearer token is a signed-in ilovegaam admin. Returns the token.
export async function requireAdmin(req: Request) {
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) throw new HttpError(401, "Sign in first");
  const ok = await rpc("is_admin", {}, token).catch(() => false);
  if (ok !== true) throw new HttpError(403, "This login isn't an ilovegaam admin");
  return token;
}

export const SERVER_SECRET = process.env.ILG_SERVER_SECRET ?? "";

export function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
export function fail(e: unknown) {
  const status = e instanceof HttpError ? e.status : 500;
  const message = e instanceof Error ? e.message : "Something went wrong";
  return json({ error: message }, status >= 400 && status < 600 ? status : 500);
}
