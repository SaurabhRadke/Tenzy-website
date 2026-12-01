import type { createClient } from "@/lib/supabase/server";

type Client = Awaited<ReturnType<typeof createClient>>;

export type MfaStep =
  | { step: "mfa"; factorId: string }
  | { step: "enroll"; factorId: string; qr: string; secret: string }
  | { step: "error"; error: string };

// After the password: ask for the authenticator code, or set one up the first time.
export async function nextMfaStep(supabase: Client): Promise<MfaStep> {
  const { data, error } = await supabase.auth.mfa.listFactors();
  if (error) {
    console.error("listFactors failed", error.message);
    return { step: "error", error: "Could not check two-step sign-in. Please try again." };
  }
  const verified = data.totp.find((f) => f.status === "verified");
  if (verified) return { step: "mfa", factorId: verified.id };

  // Clear half-finished setups, then start a fresh one.
  for (const f of data.all.filter((f) => f.status === "unverified")) {
    await supabase.auth.mfa.unenroll({ factorId: f.id });
  }
  const enrolled = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: `Tenzy admin ${Date.now()}`, issuer: "Tenzy" });
  if (enrolled.error || !enrolled.data) {
    console.error("MFA enroll failed", enrolled.error?.message);
    return { step: "error", error: "Could not start two-step sign-in setup. Check that MFA is enabled in Supabase." };
  }
  return { step: "enroll", factorId: enrolled.data.id, qr: enrolled.data.totp.qr_code, secret: enrolled.data.totp.secret };
}
