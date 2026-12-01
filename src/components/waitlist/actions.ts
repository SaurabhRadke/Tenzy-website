"use server";

import { WAITLIST_KINDS } from "@/lib/launch";
import { toE164 } from "@/lib/phone";
import { createAnonClient } from "@/lib/supabase/server";

export type WaitlistState = { status: "idle" | "joined" | "error"; message?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const KINDS = new Set<string>(WAITLIST_KINDS.map((k) => k.value));

/** A 10-digit Indian mobile (any spacing, +91 or 0 prefix) as +91XXXXXXXXXX, or a lower-cased email. */
function normaliseContact(raw: string): string | null {
  const value = raw.trim();
  if (!value || value.length > 120) return null;
  if (value.includes("@")) return EMAIL.test(value) ? value.toLowerCase() : null;
  return toE164(value);
}

// Adds a visitor to the early-access list through join_waitlist(), the only thing the public can call.
// The database rate-limits per contact and overall; a hidden "website" field catches simple bots.
export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  if (String(formData.get("website") ?? "") !== "") return { status: "joined" };

  const contact = normaliseContact(String(formData.get("contact") ?? ""));
  if (!contact) return { status: "error", message: "Enter a 10-digit mobile number or an email address." };

  const kindRaw = String(formData.get("kind") ?? "");
  const kind = KINDS.has(kindRaw) ? kindRaw : null;
  const sourceRaw = String(formData.get("source") ?? "");
  const source = /^[a-z0-9-]{1,40}$/.test(sourceRaw) ? sourceRaw : null;

  const { error } = await createAnonClient().rpc("join_waitlist", { contact, property_kind: kind, source });
  if (!error) return { status: "joined" };

  if (error.code === "53400") return { status: "error", message: "Too many tries. Please wait a while and try again." };
  console.error("join_waitlist failed", error.code, error.message);
  return { status: "error", message: "Could not add you right now. Please try again, or email us." };
}
