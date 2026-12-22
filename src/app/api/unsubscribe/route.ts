import { notice } from "@/lib/notice";
import { rpc } from "@/lib/sb";

async function run(req: Request) {
  const t = new URL(req.url).searchParams.get("t") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(t)) return notice("Link not recognized", "That unsubscribe link looks broken.", 400);
  const ok = await rpc("unsubscribe", { p_token: t }).catch(() => null);
  return ok ? notice("You're unsubscribed", "No more weekly emails. You can always sign up again from the wall.")
    : notice("Link not recognized", "That unsubscribe link didn't match anyone on the list.", 404);
}
export const GET = run;
export const POST = run; // one-click unsubscribe from mail apps
