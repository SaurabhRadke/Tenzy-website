// Turns Supabase Auth errors into short, friendly messages. Details go to the server log, never to the page.
type AuthLikeError = { message?: string; code?: string; status?: number } | null | undefined;

export function authMessage(error: AuthLikeError, fallback = "Something went wrong. Please try again."): string {
  if (!error) return fallback;
  const code = error.code ?? "";
  const msg = (error.message ?? "").toLowerCase();

  if (code === "invalid_credentials" || msg.includes("invalid login credentials")) return "Wrong mobile number or password.";
  if (code === "phone_not_confirmed" || msg.includes("phone not confirmed")) return "Verify your mobile number first.";
  if (code === "user_already_exists" || code === "phone_exists" || msg.includes("already registered"))
    return "This mobile number already has an account. Sign in instead.";
  if (code === "otp_expired" || msg.includes("token has expired") || msg.includes("invalid otp") || msg.includes("otp has expired"))
    return "That code is wrong or has expired. Ask for a new one.";
  if (code === "over_sms_send_rate_limit" || code === "over_request_rate_limit" || error.status === 429 || msg.includes("rate limit"))
    return "Too many tries. Please wait a few minutes and try again.";
  if (code === "weak_password" || msg.includes("password should")) return "Choose a stronger password (8+ characters, letters and numbers).";
  if (code === "same_password") return "Choose a password you haven't used here before.";
  if (code === "sms_send_failed" || msg.includes("sms")) return "We couldn't send the SMS. Check the number and try again.";
  if (code === "phone_provider_disabled" || code === "signup_disabled") return "Sign-up is paused right now. Please try again later.";
  if (code === "mfa_verification_failed" || msg.includes("invalid totp")) return "That code didn't match. Use the latest code from your authenticator app.";

  console.error("Supabase auth error", code || "-", error.status ?? "-", error.message ?? "");
  return fallback;
}
