import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import {
  LuCircleCheck,
  LuCreditCard,
  LuInbox,
  LuLogOut,
  LuShieldCheck,
  LuSmartphone,
  LuSparkles,
} from "react-icons/lu";

import { FormMessage } from "@/components/form-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { razorpayConfig } from "@/lib/env";
import { launched } from "@/lib/launch";
import { formatPhone } from "@/lib/phone";
import { site } from "@/lib/site";
import { getCustomer } from "@/lib/supabase/server";

import { signOutCustomer } from "../(auth)/actions";

import { cancelAtPeriodEnd, signOutPhone } from "./actions";
import { SubscribeButton } from "./subscribe-button";

export const metadata: Metadata = { title: "Your account", robots: { index: false, follow: false } };

type Entitlement = { plan: "free" | "cloud"; cloud_until: string | null; source: string | null; device_limit: number };
type Subscription = { provider_subscription_id: string; status: string; current_period_end: string | null; cancel_at_period_end: boolean };
type Payment = { provider_payment_id: string; amount_paise: number; status: string; method: string | null; paid_at: string | null; invoice_url: string | null };
type Device = { id: string; model: string | null; app_version: string | null; last_seen_at: string; revoked_at: string | null };

const SOURCE_LABEL: Record<string, string> = {
  paid: "Monthly plan",
  founding: "Founding member (free)",
  comp: "Free Cloud from the Tenzy team",
  extension: "Extended by the Tenzy team",
};

const MESSAGES: Record<string, { error?: string; info?: string }> = {
  "updated=password": { info: "Your new password is saved." },
  "updated=cancelled": { info: "Cancelled. Tenzy Cloud stays on until the end of the month you paid for." },
  "updated=device": { info: "That phone is signed out." },
  "error=cancel": { error: "We couldn't cancel right now. Please try again, or write to us." },
  "error=device": { error: "We couldn't sign that phone out. Please try again." },
  "error=subscription": { error: "That subscription wasn't found on your account." },
};

const date = (v: string | null) =>
  !v ? "–" : v === "infinity" ? "No end date" : new Date(v).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const rupees = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN")}`;

async function AccountContent({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const me = await getCustomer();
  if (!me) redirect("/login?next=/account");
  const params = await searchParams;
  const key = Object.entries(params).map(([k, v]) => `${k}=${Array.isArray(v) ? v[0] : v}`)[0] ?? "";
  const notice = MESSAGES[key];

  const db = me.supabase;
  const [account, ent, subs, payments, devices] = await Promise.all([
    db.from("accounts").select("name, phone, is_founding, created_at").maybeSingle(),
    db.rpc("my_entitlement"),
    db.from("subscriptions").select("provider_subscription_id, status, current_period_end, cancel_at_period_end").order("created_at", { ascending: false }),
    db.from("payments").select("provider_payment_id, amount_paise, status, method, paid_at, invoice_url").order("paid_at", { ascending: false }).limit(24),
    db.from("devices").select("id, model, app_version, last_seen_at, revoked_at").is("revoked_at", null).order("last_seen_at", { ascending: false }),
  ]);

  if (!account.data) {
    // Signed in, but not a phone account (for example the admin's email login).
    return (
      <div className="container account-shell">
        <div className="card">
          <h2>This sign-in has no Tenzy Cloud account</h2>
          <p>Tenzy Cloud accounts use a mobile number. Team members manage the service from the admin area.</p>
          <div className="hero-actions">
            <Link href="/admin" className="btn btn-primary">
              Open admin
            </Link>
            <form action={signOutCustomer}>
              <button type="submit" className="btn btn-outline">
                <LuLogOut aria-hidden /> Sign out
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (ent.error) console.error("my_entitlement failed", ent.error.message);
  const e = (ent.data ?? { plan: "free", cloud_until: null, source: null, device_limit: site.cloud.deviceLimit }) as Entitlement;
  const isCloud = e.plan === "cloud";
  const activeSub = ((subs.data ?? []) as Subscription[]).find((s) => ["active", "authenticated", "pending", "halted"].includes(s.status));
  const paymentRows = (payments.data ?? []) as Payment[];
  const phones = (devices.data ?? []) as Device[];
  const paymentsOpen = launched && !!razorpayConfig();

  return (
    <div className="container account-shell">
      <div className="account-head">
        <div>
          <span className="eyebrow">
            <span className="dot" /> Tenzy Cloud
          </span>
          <h1>{account.data.name ? `Hello, ${account.data.name.split(" ")[0]}` : "Your account"}</h1>
          <p>Signed in as {formatPhone(account.data.phone)}</p>
        </div>
        <form action={signOutCustomer}>
          <button type="submit" className="btn btn-outline btn-sm">
            <LuLogOut aria-hidden /> Sign out
          </button>
        </form>
      </div>

      {notice && <FormMessage error={notice.error} info={notice.info} />}

      <div className="account-grid">
        <div className="stack">
          <section className={isCloud ? "card plan-card cloud" : "card plan-card"} aria-labelledby="plan-h">
            <div className="card-head">
              <h2 id="plan-h">Your plan</h2>
              {isCloud ? (
                <span className="badge badge-ok">
                  <LuCircleCheck aria-hidden /> Active
                </span>
              ) : (
                <span className="badge">Free</span>
              )}
            </div>
            <div>
              <div className="plan-big">{isCloud ? "Tenzy Cloud" : "Free plan"}</div>
              <p className="muted">
                {isCloud
                  ? "Unlimited properties, automatic backup and sync on up to 3 phones."
                  : `Every feature, offline, up to ${site.cloud.freePropertyLimit} properties. Data stays on your phone.`}
              </p>
            </div>
            <dl className="kv">
              {isCloud && (
                <div>
                  <dt>Type</dt>
                  <dd>{SOURCE_LABEL[e.source ?? ""] ?? "Tenzy Cloud"}</dd>
                </div>
              )}
              {isCloud && (
                <div>
                  <dt>{activeSub && !activeSub.cancel_at_period_end ? "Renews on" : "Active until"}</dt>
                  <dd>{date(e.cloud_until)}</dd>
                </div>
              )}
              {activeSub?.status === "pending" && (
                <div>
                  <dt>Payment</dt>
                  <dd>
                    <span className="badge badge-warn">Retrying, update your payment method</span>
                  </dd>
                </div>
              )}
              <div>
                <dt>Phones</dt>
                <dd>
                  {phones.length} of {e.device_limit}
                </dd>
              </div>
            </dl>

            {!isCloud && paymentsOpen && <SubscribeButton priceRupees={site.cloud.priceRupees} />}
            {!isCloud && !paymentsOpen && (
              <p className="path-note">
                <LuSparkles aria-hidden />
                <span>
                  Payments open soon. The first 10 owners get Tenzy Cloud free as founding members: write to{" "}
                  <a className="link" href={`mailto:${site.supportEmail}?subject=Founding%20member`}>
                    {site.supportEmail}
                  </a>
                  .
                </span>
              </p>
            )}
            {activeSub && !activeSub.cancel_at_period_end && (
              <form action={cancelAtPeriodEnd}>
                <input type="hidden" name="subscription" value={activeSub.provider_subscription_id} />
                <button type="submit" className="btn btn-ghost btn-sm">
                  Cancel at the end of this month
                </button>
              </form>
            )}
            {activeSub?.cancel_at_period_end && <p className="muted">Cancelled. Cloud stays on until {date(e.cloud_until)}.</p>}
          </section>

          <section className="card" aria-labelledby="pay-h">
            <div className="card-head">
              <h2 id="pay-h">Payments</h2>
              <span className="count">{paymentRows.length}</span>
            </div>
            {paymentRows.length === 0 ? (
              <div className="empty">
                <LuInbox aria-hidden /> No payments yet.
              </div>
            ) : (
              <ul className="list-rows">
                {paymentRows.map((p) => (
                  <li key={p.provider_payment_id}>
                    <span className="ico">
                      <LuCreditCard aria-hidden />
                    </span>
                    <div className="grow">
                      <strong>{rupees(p.amount_paise)}</strong>
                      <small>
                        {date(p.paid_at)} · {p.method?.toUpperCase() ?? "Payment"}
                      </small>
                    </div>
                    <span className={p.status === "captured" ? "badge badge-ok" : p.status === "failed" ? "badge badge-danger" : "badge"}>
                      {p.status === "captured" ? "Paid" : p.status}
                    </span>
                    {p.invoice_url && (
                      <a className="link" href={p.invoice_url} target="_blank" rel="noopener noreferrer">
                        Invoice
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="stack">
          <section className="card" aria-labelledby="phones-h">
            <div className="card-head">
              <h2 id="phones-h">Phones</h2>
              <span className="count">
                {phones.length} / {e.device_limit}
              </span>
            </div>
            {phones.length === 0 ? (
              <div className="empty">
                <LuSmartphone aria-hidden /> Sign in from the Tenzy app: Settings → Tenzy Cloud.
              </div>
            ) : (
              <ul className="list-rows">
                {phones.map((d) => (
                  <li key={d.id}>
                    <span className="ico">
                      <LuSmartphone aria-hidden />
                    </span>
                    <div className="grow">
                      <strong>{d.model ?? "Phone"}</strong>
                      <small>
                        Last seen {date(d.last_seen_at)} · app {d.app_version ?? "?"}
                      </small>
                    </div>
                    <form action={signOutPhone}>
                      <input type="hidden" name="device" value={d.id} />
                      <button type="submit" className="btn btn-ghost btn-sm">
                        Sign out
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card" aria-labelledby="safe-h">
            <h2 id="safe-h">
              <LuShieldCheck aria-hidden style={{ display: "inline", width: 18, height: 18, marginRight: 8, verticalAlign: -3 }} />
              Your data
            </h2>
            <p>
              Whatever happens to payments, nothing on your phone is ever locked or deleted. Need help?{" "}
              <Link className="link" href="/contact">
                Contact us
              </Link>
              .
            </p>
            <Link href="/forgot-password" className="btn btn-outline btn-sm" style={{ justifySelf: "start" }}>
              Change password
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}

function Loading() {
  return (
    <div className="container account-shell" aria-busy="true">
      <div className="skeleton" style={{ height: 80 }} />
      <div className="account-grid">
        <div className="skeleton" style={{ height: 360 }} />
        <div className="skeleton" style={{ height: 240 }} />
      </div>
    </div>
  );
}

export default function AccountPage({ searchParams }: PageProps<"/account">) {
  return (
    <>
      <SiteHeader launched={launched} />
      <main id="main">
        <Suspense fallback={<Loading />}>
          <AccountContent searchParams={searchParams} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

