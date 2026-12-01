// Razorpay Subscriptions over its REST API (no SDK needed). Server only: uses the key secret.
import { razorpayConfig } from "@/lib/env";

const API = "https://api.razorpay.com/v1";
// Monthly charges for up to 10 years; the owner can cancel any time.
const TOTAL_CYCLES = 120;

export class RazorpayError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function call<T>(path: string, body: unknown): Promise<T> {
  const cfg = razorpayConfig();
  if (!cfg) throw new RazorpayError("Payments are not set up yet.", 503);
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${cfg.keyId}:${cfg.keySecret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const json = (await res.json().catch(() => ({}))) as T & { error?: { description?: string } };
  if (!res.ok) {
    console.error("Razorpay error", path, res.status, json.error?.description);
    throw new RazorpayError("The payment service is busy. Please try again in a minute.", res.status);
  }
  return json;
}

/** Creates a monthly subscription for this user and returns Razorpay's hosted payment link. */
export async function createSubscription(userId: string, phone: string) {
  const cfg = razorpayConfig();
  if (!cfg) throw new RazorpayError("Payments are not set up yet.", 503);
  const sub = await call<{ id: string; short_url?: string }>("/subscriptions", {
    plan_id: cfg.planId,
    total_count: TOTAL_CYCLES,
    customer_notify: 1,
    notify_info: { notify_phone: phone.replace(/^\+91/, "") },
    // The webhook links the subscription to the account with this.
    notes: { user_id: userId },
  });
  if (!sub.short_url) throw new RazorpayError("Could not open the payment page.", 502);
  return { id: sub.id, url: sub.short_url };
}

/** Cancels at the end of the paid month (Cloud keeps working until then). */
export async function cancelSubscription(subscriptionId: string) {
  if (!/^sub_[A-Za-z0-9]+$/.test(subscriptionId)) throw new RazorpayError("Unknown subscription.", 400);
  await call(`/subscriptions/${subscriptionId}/cancel`, { cancel_at_cycle_end: 1 });
}
