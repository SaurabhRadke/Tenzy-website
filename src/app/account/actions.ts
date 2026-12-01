"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { launched } from "@/lib/launch";
import { cancelSubscription, createSubscription, RazorpayError } from "@/lib/razorpay";
import { getCustomer } from "@/lib/supabase/server";

export type AccountActionState = { error?: string; info?: string };

const ACTIVE = ["created", "authenticated", "active", "pending", "halted"];

// Starts a Razorpay subscription and sends the owner to Razorpay's payment page.
// Being paid is decided only by the verified webhook, never by coming back from this page.
export async function startSubscription(): Promise<AccountActionState> {
  const me = await getCustomer();
  if (!me) redirect("/login?next=/account");
  if (!launched) return { info: "Payments open at launch." };

  const { data: account } = await me.supabase.from("accounts").select("user_id, phone").maybeSingle();
  if (!account) return { error: "Verify your mobile number first." };

  const { data: ent } = await me.supabase.rpc("my_entitlement");
  if ((ent as { plan?: string; source?: string } | null)?.source === "paid") {
    return { info: "Tenzy Cloud is already active on this account." };
  }

  const { data: subs } = await me.supabase.from("subscriptions").select("status").in("status", ACTIVE).limit(1);
  if (subs?.some((s) => s.status !== "created")) {
    return { info: "You already have a subscription. Check its status below." };
  }

  let url: string;
  try {
    ({ url } = await createSubscription(me.userId, account.phone));
  } catch (e) {
    return { error: e instanceof RazorpayError ? e.message : "Could not start the payment. Please try again." };
  }
  redirect(url);
}

export async function cancelAtPeriodEnd(form: FormData): Promise<void> {
  const me = await getCustomer();
  if (!me) redirect("/login?next=/account");
  const id = String(form.get("subscription") ?? "");
  const { data: sub } = await me.supabase
    .from("subscriptions")
    .select("provider_subscription_id")
    .eq("provider_subscription_id", id)
    .maybeSingle();
  if (!sub) redirect("/account?error=subscription");
  try {
    await cancelSubscription(sub.provider_subscription_id);
  } catch (e) {
    console.error("Cancel failed", e instanceof Error ? e.message : e);
    redirect("/account?error=cancel");
  }
  const { error } = await me.supabase.rpc("mark_cancel_requested", { p_provider_subscription_id: id, p_cancel: true });
  if (error) console.error("mark_cancel_requested failed", error.message);
  revalidatePath("/account");
  redirect("/account?updated=cancelled");
}

export async function signOutPhone(form: FormData): Promise<void> {
  const me = await getCustomer();
  if (!me) redirect("/login?next=/account");
  const id = String(form.get("device") ?? "");
  if (/^[0-9a-f-]{36}$/i.test(id)) {
    const { error } = await me.supabase.rpc("revoke_device", { p_device_id: id });
    if (error) {
      console.error("revoke_device failed", error.message);
      redirect("/account?error=device");
    }
  }
  revalidatePath("/account");
  redirect("/account?updated=device");
}
