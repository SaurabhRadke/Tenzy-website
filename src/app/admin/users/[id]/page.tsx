import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { LuArrowLeft, LuCreditCard, LuGift, LuHistory, LuInbox, LuSmartphone, LuUser } from "react-icons/lu";

import { formatPhone } from "@/lib/phone";
import { getAdmin } from "@/lib/supabase/server";

import { AdminHeader } from "../../admin-header";
import { GrantForm } from "../../admin-forms";
import { revokeDevice, revokeGrant } from "../../actions";

export const metadata: Metadata = { title: "Cloud user · Admin", robots: { index: false, follow: false } };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const date = (v: string | null | undefined) =>
  !v ? "–" : v === "infinity" ? "No end date" : new Date(v).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

type Grant = { id: string; kind: string; starts_at: string; ends_at: string | null; reason: string | null; revoked_at: string | null };
type Device = { id: string; model: string | null; app_version: string | null; last_seen_at: string; revoked_at: string | null };
type Sub = { provider_subscription_id: string; status: string; current_period_end: string | null; cancel_at_period_end: boolean };
type Pay = { provider_payment_id: string; amount_paise: number; status: string; method: string | null; paid_at: string | null };
type Audit = { id: number; action: string; details: unknown; at: string };

function Empty({ text }: { text: string }) {
  return (
    <div className="empty">
      <LuInbox aria-hidden /> {text}
    </div>
  );
}

async function UserDetail({ params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const db = admin.supabase;

  const [user, grants, devices, subs, pays, audit, kpis] = await Promise.all([
    db.from("admin_cloud_users").select("*").eq("user_id", id).maybeSingle(),
    db.from("entitlement_grants").select("id, kind, starts_at, ends_at, reason, revoked_at").eq("user_id", id).order("created_at", { ascending: false }),
    db.from("devices").select("id, model, app_version, last_seen_at, revoked_at").eq("user_id", id).order("last_seen_at", { ascending: false }),
    db.from("subscriptions").select("provider_subscription_id, status, current_period_end, cancel_at_period_end").eq("user_id", id).order("created_at", { ascending: false }),
    db.from("payments").select("provider_payment_id, amount_paise, status, method, paid_at").eq("user_id", id).order("paid_at", { ascending: false }).limit(50),
    db.from("admin_audit").select("id, action, details, at").eq("target_user", id).order("at", { ascending: false }).limit(30),
    db.from("admin_cloud_kpis").select("founding_used, founding_slots").maybeSingle(),
  ]);
  if (user.error) console.error("admin_cloud_users failed", user.error.message);
  if (!user.data) notFound();
  await db.rpc("log_admin_action", { action: "view_cloud_user", target: id });

  const u = user.data as { name: string | null; phone: string; plan: string; source: string | null; cloud_until: string | null; is_founding: boolean; created_at: string; owner_id: string | null };
  const foundingLeft = Math.max(0, Number(kpis.data?.founding_slots ?? 10) - Number(kpis.data?.founding_used ?? 0));
  const isOwner = admin.role === "owner";

  return (
    <>
      <AdminHeader email={admin.email} role={admin.role} current="/admin/users" />
      <main className="container admin-main" id="main">
        <Link href="/admin/users" className="link" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <LuArrowLeft aria-hidden /> All users
        </Link>
        <div className="admin-head">
          <div>
            <h1>{u.name ?? "(no name)"}</h1>
            <p>
              {formatPhone(u.phone)} · joined {date(u.created_at)}
            </p>
          </div>
          {u.plan === "cloud" ? <span className="badge badge-ok">Cloud · {u.source}</span> : <span className="badge">Free account</span>}
        </div>

        <div className="panels-grid">
          <section className="panel" aria-labelledby="acct-h">
            <div className="panel-head">
              <h2 id="acct-h">
                <LuUser aria-hidden /> Account
              </h2>
            </div>
            <dl className="kv">
              <div>
                <dt>Plan</dt>
                <dd>{u.plan === "cloud" ? "Tenzy Cloud" : "Free"}</dd>
              </div>
              <div>
                <dt>Cloud until</dt>
                <dd>{date(u.cloud_until)}</dd>
              </div>
              <div>
                <dt>Founding member</dt>
                <dd>{u.is_founding ? "Yes" : "No"}</dd>
              </div>
              <div>
                <dt>Data linked</dt>
                <dd>{u.owner_id ? "Yes" : "Not yet (sign in from the app)"}</dd>
              </div>
            </dl>
          </section>

          {isOwner && (
            <section className="panel" aria-labelledby="grant-h">
              <div className="panel-head">
                <h2 id="grant-h">
                  <LuGift aria-hidden /> Give free Cloud
                </h2>
              </div>
              <GrantForm userId={id} foundingLeft={foundingLeft} isFounding={u.is_founding} />
            </section>
          )}
        </div>

        <section className="panel" aria-labelledby="grants-h">
          <div className="panel-head">
            <h2 id="grants-h">
              <LuGift aria-hidden /> Free Cloud grants
            </h2>
            <span className="count">{grants.data?.length ?? 0}</span>
          </div>
          {!grants.data?.length ? (
            <Empty text="No grants." />
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Kind</th>
                    <th scope="col">From</th>
                    <th scope="col">Until</th>
                    <th scope="col">Reason</th>
                    <th scope="col">Status</th>
                    <th scope="col" />
                  </tr>
                </thead>
                <tbody>
                  {(grants.data as Grant[]).map((g) => (
                    <tr key={g.id}>
                      <td>{g.kind}</td>
                      <td>{date(g.starts_at)}</td>
                      <td>{date(g.ends_at ?? "infinity")}</td>
                      <td>{g.reason ?? "–"}</td>
                      <td>{g.revoked_at ? <span className="badge badge-danger">Revoked</span> : <span className="badge badge-ok">Active</span>}</td>
                      <td>
                        {isOwner && !g.revoked_at && (
                          <form action={revokeGrant}>
                            <input type="hidden" name="grant" value={g.id} />
                            <input type="hidden" name="user" value={id} />
                            <button type="submit" className="btn btn-danger btn-sm">
                              Revoke
                            </button>
                          </form>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="panels-grid">
          <section className="panel" aria-labelledby="dev-h">
            <div className="panel-head">
              <h2 id="dev-h">
                <LuSmartphone aria-hidden /> Phones
              </h2>
            </div>
            {!devices.data?.length ? (
              <Empty text="No phones yet." />
            ) : (
              <ul className="list-rows">
                {(devices.data as Device[]).map((d) => (
                  <li key={d.id}>
                    <div className="grow">
                      <strong>{d.model ?? "Phone"}</strong>
                      <small>
                        {d.revoked_at ? `Signed out ${date(d.revoked_at)}` : `Last seen ${date(d.last_seen_at)}`} · app {d.app_version ?? "?"}
                      </small>
                    </div>
                    {isOwner && !d.revoked_at && (
                      <form action={revokeDevice}>
                        <input type="hidden" name="device" value={d.id} />
                        <input type="hidden" name="user" value={id} />
                        <button type="submit" className="btn btn-ghost btn-sm">
                          Sign out
                        </button>
                      </form>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel" aria-labelledby="pay-h">
            <div className="panel-head">
              <h2 id="pay-h">
                <LuCreditCard aria-hidden /> Subscription and payments
              </h2>
            </div>
            {(subs.data as Sub[] | null)?.map((s) => (
              <p key={s.provider_subscription_id} className="muted" style={{ marginBottom: 12 }}>
                <code>{s.provider_subscription_id}</code> · {s.status}
                {s.cancel_at_period_end ? " (cancels at period end)" : ""} · until {date(s.current_period_end)}
              </p>
            ))}
            {!pays.data?.length ? (
              <Empty text="No payments." />
            ) : (
              <ul className="list-rows">
                {(pays.data as Pay[]).map((p) => (
                  <li key={p.provider_payment_id}>
                    <div className="grow">
                      <strong>₹{(p.amount_paise / 100).toLocaleString("en-IN")}</strong>
                      <small>
                        {date(p.paid_at)} · {p.method ?? "?"}
                      </small>
                    </div>
                    <span className={p.status === "captured" ? "badge badge-ok" : p.status === "failed" ? "badge badge-danger" : "badge"}>{p.status}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <section className="panel" aria-labelledby="audit-h">
          <div className="panel-head">
            <h2 id="audit-h">
              <LuHistory aria-hidden /> Admin history
            </h2>
          </div>
          {!audit.data?.length ? (
            <Empty text="No admin actions yet." />
          ) : (
            <ul className="list-rows">
              {(audit.data as Audit[]).map((a) => (
                <li key={a.id}>
                  <div className="grow">
                    <strong>{a.action.replaceAll("_", " ")}</strong>
                    <small>{date(a.at)}</small>
                  </div>
                  <code style={{ whiteSpace: "normal" }}>{JSON.stringify(a.details ?? {})}</code>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}

export default function AdminUserPage({ params }: PageProps<"/admin/users/[id]">) {
  return (
    <div className="admin-shell">
      <Suspense fallback={<div className="container admin-main"><div className="skeleton" style={{ height: 400 }} /></div>}>
        <UserDetail params={params} />
      </Suspense>
    </div>
  );
}
