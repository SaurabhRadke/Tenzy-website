"use server";

import { redirect } from "next/navigation";

import { authMessage } from "@/lib/auth-errors";
import { parseLoginId, passwordProblem, toE164 } from "@/lib/phone";
import { createClient } from "@/lib/supabase/server";

export type AuthState = {
  step: "form" | "verify" | "password";
  phone?: string;
  error?: string;
  info?: string;
};

const BAD_PHONE = "Enter a valid 10-digit Indian mobile number.";

/** Only same-site paths, so a crafted ?next= can't send people to another website. */
function safeNext(value: FormDataEntryValue | null): string {
  const next = String(value ?? "");
  return next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "/account";
}

const field = (form: FormData, name: string, max = 200) => String(form.get(name) ?? "").slice(0, max);

export async function signIn(_prev: AuthState, form: FormData): Promise<AuthState> {
  const id = parseLoginId(field(form, "identifier", 120));
  const password = field(form, "password");
  if (!id) return { step: "form", error: "Enter your email or 10-digit mobile number." };
  if (!password) return { step: "form", error: "Enter your password." };

  const supabase = await createClient();
  if ("email" in id) {
    const { error } = await supabase.auth.signInWithPassword({ email: id.email, password });
    if (error) {
      const wrong = "Wrong email or password.";
      return { step: "form", error: error.code === "invalid_credentials" ? wrong : authMessage(error, wrong) };
    }
    // Admins continue to the authenticator step; the password alone never opens the admin area.
    const { data: role, error: roleError } = await supabase.rpc("my_admin_role");
    if (roleError) console.error("my_admin_role failed", roleError.message);
    redirect(role === "owner" || role === "viewer" ? "/admin/login" : safeNext(form.get("next")));
  }
  const { phone } = id;
  const { error } = await supabase.auth.signInWithPassword({ phone, password });
  if (error) {
    if (error.code === "phone_not_confirmed") {
      const resent = await supabase.auth.resend({ type: "sms", phone });
      if (resent.error) return { step: "form", error: authMessage(resent.error) };
      return { step: "verify", phone, info: "Verify your number to finish. We sent a 6-digit code." };
    }
    return { step: "form", error: authMessage(error) };
  }
  redirect(safeNext(form.get("next")));
}

export async function signUp(_prev: AuthState, form: FormData): Promise<AuthState> {
  const name = field(form, "name", 80).trim();
  const phone = toE164(field(form, "phone", 20));
  const password = field(form, "password");
  const confirm = field(form, "confirm");
  if (!phone) return { step: "form", error: BAD_PHONE };
  const problem = passwordProblem(password);
  if (problem) return { step: "form", error: problem };
  if (password !== confirm) return { step: "form", error: "The two passwords don't match." };
  if (form.get("terms") !== "on") return { step: "form", error: "Please accept the terms and privacy policy." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({ phone, password, options: { data: { name: name || null } } });
  if (error) return { step: "form", error: authMessage(error) };
  // With phone confirmation off (testing), Supabase signs the user straight in.
  if (data.session) redirect(safeNext(form.get("next")));
  return { step: "verify", phone, info: "We sent a 6-digit code by SMS." };
}

export async function verifyPhone(prev: AuthState, form: FormData): Promise<AuthState> {
  const phone = toE164(field(form, "phone", 20));
  const token = field(form, "token", 10).replace(/\D/g, "");
  if (!phone) return { step: "form", error: BAD_PHONE };
  if (token.length !== 6) return { ...prev, step: "verify", phone, error: "Enter the 6-digit code.", info: undefined };

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ phone, token, type: "sms" });
  if (error) return { step: "verify", phone, error: authMessage(error) };
  redirect(safeNext(form.get("next")));
}

export async function resendCode(_prev: AuthState, form: FormData): Promise<AuthState> {
  const phone = toE164(field(form, "phone", 20));
  const purpose = field(form, "purpose", 10);
  if (!phone) return { step: "form", error: BAD_PHONE };
  const supabase = await createClient();
  const { error } =
    purpose === "reset"
      ? await supabase.auth.signInWithOtp({ phone, options: { shouldCreateUser: false } })
      : await supabase.auth.resend({ type: "sms", phone });
  if (error && !(purpose === "reset" && error.code === "otp_disabled")) {
    return { step: "verify", phone, error: authMessage(error) };
  }
  return { step: "verify", phone, info: "A new code is on its way." };
}

// Forgot password: 1) send a code, 2) verify it (this signs the user in), 3) set a new password.
export async function requestReset(_prev: AuthState, form: FormData): Promise<AuthState> {
  const phone = toE164(field(form, "phone", 20));
  if (!phone) return { step: "form", error: BAD_PHONE };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({ phone, options: { shouldCreateUser: false } });
  // Don't reveal whether a number has an account: unknown numbers get the same screen.
  if (error && error.status === 429) return { step: "form", error: authMessage(error) };
  if (error && error.code !== "otp_disabled" && error.code !== "user_not_found") {
    console.error("Password reset OTP failed", error.code, error.message);
  }
  return { step: "verify", phone, info: "If this number has a Tenzy account, we sent it a 6-digit code." };
}

export async function verifyReset(_prev: AuthState, form: FormData): Promise<AuthState> {
  const phone = toE164(field(form, "phone", 20));
  const token = field(form, "token", 10).replace(/\D/g, "");
  if (!phone) return { step: "form", error: BAD_PHONE };
  if (token.length !== 6) return { step: "verify", phone, error: "Enter the 6-digit code." };
  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ phone, token, type: "sms" });
  if (error) return { step: "verify", phone, error: authMessage(error) };
  return { step: "password", phone };
}

export async function setNewPassword(_prev: AuthState, form: FormData): Promise<AuthState> {
  const password = field(form, "password");
  const confirm = field(form, "confirm");
  const problem = passwordProblem(password);
  if (problem) return { step: "password", error: problem };
  if (password !== confirm) return { step: "password", error: "The two passwords don't match." };
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { step: "password", error: authMessage(error) };
  redirect("/account?updated=password");
}

export async function signOutCustomer() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
