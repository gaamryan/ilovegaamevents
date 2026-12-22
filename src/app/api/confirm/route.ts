import { notice } from "@/lib/notice";
import { rpc } from "@/lib/sb";

export async function GET(req: Request) {
  const t = new URL(req.url).searchParams.get("t") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(t)) return notice("Link not recognized", "That confirm link looks broken. Try signing up again from the wall.", 400);
  const ok = await rpc("confirm_subscription", { p_token: t }).catch(() => null);
  return ok ? notice("You're in!", "Your weekly email is confirmed. It lands every Thursday morning with the week's posters.")
    : notice("Link not recognized", "That confirm link didn't match a sign-up. Try signing up again from the wall.", 404);
}
