// Public "Post an event" form: lands as a pending event (review queue) via the submit_event RPC.
import { fail, json, rpc } from "@/lib/sb";

export async function POST(req: Request) {
  try {
    const p = await req.json();
    if (p.website) return json({ slug: "thanks" }); // honeypot
    const slug = await rpc("submit_event", { p });
    return json({ slug });
  } catch (e) { return fail(e); }
}
