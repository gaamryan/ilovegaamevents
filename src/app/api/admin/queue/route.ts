import { pendingQueue } from "@/lib/admin";
import { fail, json, requireAdmin } from "@/lib/sb";

export async function GET(req: Request) {
  try {
    const token = await requireAdmin(req);
    return json({ queue: await pendingQueue(token) });
  } catch (e) { return fail(e); }
}
