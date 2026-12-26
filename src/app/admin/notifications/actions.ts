"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { buildPush } from "@/lib/push/draft";
import { getAdmin } from "@/lib/supabase/server";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

// The database writes these for people; anything else stays in the server log.
function friendly(error: { message: string; code?: string }): string {
  if (error.code === "22023" || error.code === "P0002") return error.message;
  if (error.code === "42501") return "Only the owner admin can send notifications.";
  console.error("Push action failed", error.code, error.message);
  return "Something went wrong. Nothing new was sent. Please try again.";
}

async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** How many phones the message would reach. Sends nothing. */
export async function checkPush(draft: unknown): Promise<{ reach: number } | { error: string }> {
  const admin = await requireAdmin();
  const push = buildPush(draft);
  if ("error" in push) return push;
  const { data, error } = await admin.supabase.rpc("admin_push_reach", { p_audience: push.audience });
  if (error) return { error: friendly(error) };
  return data > 0 ? { reach: data } : { error: "No phone matches this choice yet." };
}

/** Queues the message. The same id is sent only once, however often this is called. */
export async function sendPush(id: string, draft: unknown): Promise<{ sent: number } | { error: string }> {
  const admin = await requireAdmin();
  if (typeof id !== "string" || !UUID.test(id)) return { error: "Reload the page and try again." };
  const push = buildPush(draft);
  if ("error" in push) return push;
  const { data, error } = await admin.supabase.rpc("admin_send_push", {
    p_id: id,
    p_texts: push.texts,
    p_audience: push.audience,
    p_open: push.open,
  });
  if (error) return { error: friendly(error) };
  revalidatePath("/admin/notifications");
  return { sent: data };
}
