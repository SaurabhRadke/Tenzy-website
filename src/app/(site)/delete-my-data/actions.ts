"use server";

import { createClient } from "@/lib/supabase/server";

export type DeletionState = { status: "idle" | "sent" | "error"; message?: string };

// Files a deletion request through the request_deletion() function (the only thing the public can call).
export async function requestDeletion(_prev: DeletionState, formData: FormData): Promise<DeletionState> {
  const contact = String(formData.get("contact") ?? "").trim().toLowerCase();
  const valid = /^[0-9]{10}$/.test(contact) || /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(contact);
  if (!valid) return { status: "error", message: "Enter a 10-digit mobile number or an email address." };

  const supabase = await createClient();
  const { error } = await supabase.rpc("request_deletion", { contact });
  if (error) return { status: "error", message: "Could not send the request. Please try again or email us." };
  return { status: "sent" };
}
