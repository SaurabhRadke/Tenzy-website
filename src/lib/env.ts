// Server and public settings. The anon key is safe in the browser: every table is behind row-level security
// (see supabase/schema.sql). The service-role key is never used by this website.
function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(`Missing environment variable ${name}. Copy .env.example to .env.local.`);
  return value;
}

export const env = {
  supabaseUrl: required("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL),
  supabaseKey: required("NEXT_PUBLIC_SUPABASE_ANON_KEY", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
};

// Razorpay is optional until payments open: without keys the pricing page offers founding membership instead.
// The secret stays on the server (never NEXT_PUBLIC_). The webhook secret lives in the database (private.secrets).
export function razorpayConfig() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  const planId = process.env.RAZORPAY_PLAN_ID;
  if (!keyId || !keySecret || !planId) return null;
  return { keyId, keySecret, planId };
}
