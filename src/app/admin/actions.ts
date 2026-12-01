"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getAdmin } from "@/lib/supabase/server";

export type AdminActionState = { error?: string; info?: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Database errors are written for people (e.g. "all 10 founding slots are used"); anything else is generic.
function friendly(error: { message?: string; code?: string } | null): string | undefined {
  if (!error) return undefined;
  if (error.code === "P0001" || error.code === "P0002" || error.code === "22023") return error.message;
  if (error.code === "42501") return "Only the owner admin can do this.";
  console.error("Admin action failed", error.code, error.message);
  return "Something went wrong. Please try again.";
}

async function ownerAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

// Approve or reject a deletion request. The database only allows the 'owner' role to do this.
export async function resolveDeletion(form: FormData) {
  const admin = await ownerAdmin();
  const id = Number(form.get("id"));
  const approve = form.get("approve") === "true";
  if (Number.isInteger(id) && id > 0) {
    const { error } = await admin.supabase.rpc("complete_deletion", { request_id: id, approve });
    if (error) console.error("complete_deletion failed", error.message);
  }
  revalidatePath("/admin");
  redirect("/admin#deletions");
}

export async function grantCloud(_prev: AdminActionState, form: FormData): Promise<AdminActionState> {
  const admin = await ownerAdmin();
  const userId = String(form.get("user") ?? "");
  const kind = String(form.get("kind") ?? "");
  const months = String(form.get("months") ?? "");
  const reason = String(form.get("reason") ?? "").slice(0, 300);
  if (!UUID.test(userId)) return { error: "Unknown user." };
  if (!["founding", "comp", "extension"].includes(kind)) return { error: "Pick what kind of free Cloud to give." };
  const monthsValue = months === "none" ? null : Number(months);
  if (monthsValue !== null && (!Number.isInteger(monthsValue) || monthsValue < 1 || monthsValue > 120)) return { error: "Pick a duration." };

  const { error } = await admin.supabase.rpc("admin_grant_cloud", { p_user_id: userId, p_kind: kind, p_months: monthsValue, p_reason: reason });
  if (error) return { error: friendly(error) };
  revalidatePath(`/admin/users/${userId}`);
  revalidatePath("/admin/users");
  return { info: kind === "founding" ? "Founding membership given. Cloud is on in the app after “Check again”." : "Free Cloud given." };
}

export async function revokeGrant(form: FormData) {
  const admin = await ownerAdmin();
  const grantId = String(form.get("grant") ?? "");
  const userId = String(form.get("user") ?? "");
  if (UUID.test(grantId)) {
    const { error } = await admin.supabase.rpc("admin_revoke_grant", { p_grant_id: grantId });
    if (error) console.error("admin_revoke_grant failed", error.message);
  }
  revalidatePath(`/admin/users/${userId}`);
  redirect(UUID.test(userId) ? `/admin/users/${userId}` : "/admin/users");
}

export async function revokeDevice(form: FormData) {
  const admin = await ownerAdmin();
  const deviceId = String(form.get("device") ?? "");
  const userId = String(form.get("user") ?? "");
  if (UUID.test(deviceId)) {
    const { error } = await admin.supabase.rpc("admin_revoke_device", { p_device_id: deviceId });
    if (error) console.error("admin_revoke_device failed", error.message);
  }
  revalidatePath(`/admin/users/${userId}`);
  redirect(UUID.test(userId) ? `/admin/users/${userId}` : "/admin/users");
}

const SETTINGS = ["founding_slots", "grace_days", "device_limit", "free_property_limit"] as const;

export async function saveSettings(_prev: AdminActionState, form: FormData): Promise<AdminActionState> {
  const admin = await ownerAdmin();
  for (const key of SETTINGS) {
    const value = Number(form.get(key));
    if (!Number.isInteger(value) || value < 0 || value > 1000) return { error: `Enter a whole number for ${key.replaceAll("_", " ")}.` };
    const { error } = await admin.supabase.rpc("admin_set_setting", { p_key: key, p_value: value });
    if (error) return { error: friendly(error) };
  }
  revalidatePath("/admin/users");
  return { info: "Settings saved." };
}
