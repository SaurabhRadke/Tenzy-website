"use server";

import { redirect } from "next/navigation";

import { nextMfaStep } from "@/lib/admin-mfa";
import { authMessage } from "@/lib/auth-errors";
import { createClient } from "@/lib/supabase/server";

export type AdminLoginState =
  | { step: "password"; error?: string }
  | { step: "mfa"; factorId: string; error?: string }
  | { step: "enroll"; factorId: string; qr: string; secret: string; error?: string };

const FAILED = "Wrong email or password.";

export async function adminSignIn(_prev: AdminLoginState, form: FormData): Promise<AdminLoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 120);
  const password = String(form.get("password") ?? "").slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email) || !password) return { step: "password", error: FAILED };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { step: "password", error: error.code === "invalid_credentials" ? FAILED : authMessage(error, FAILED) };

  const { data: role } = await supabase.rpc("my_admin_role");
  if (role !== "owner" && role !== "viewer") {
    await supabase.auth.signOut();
    return { step: "password", error: "This account has no admin access." };
  }
  const next = await nextMfaStep(supabase);
  if (next.step === "error") return { step: "password", error: next.error };
  return next;
}

export type VerifyState = { factorId?: string; error?: string };

export async function adminVerifyCode(_prev: VerifyState, form: FormData): Promise<VerifyState> {
  const factorId = String(form.get("factor") ?? "");
  const code = String(form.get("code") ?? "").replace(/\D/g, "");
  if (!/^[0-9a-f-]{36}$/i.test(factorId)) return { factorId, error: "Start again: sign in with your password." };
  if (code.length !== 6) return { factorId, error: "Enter the 6-digit code from your authenticator app." };

  const supabase = await createClient();
  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
  if (error) return { factorId, error: authMessage(error, "That code didn't match. Try the newest one.") };
  redirect("/admin");
}

export async function adminSignOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
