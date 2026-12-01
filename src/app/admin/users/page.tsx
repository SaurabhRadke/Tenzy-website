import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LuInbox, LuSearch, LuSettings, LuUsers } from "react-icons/lu";

import { formatPhone } from "@/lib/phone";
import { getAdmin } from "@/lib/supabase/server";

import { AdminHeader } from "../admin-header";
import { SettingsForm } from "../admin-forms";

export const metadata: Metadata = { title: "Cloud users · Admin", robots: { index: false, follow: false } };

type UserRow = {
  user_id: string;
  name: string | null;
  phone: string;
  is_founding: boolean;
  created_at: string;
  plan: "free" | "cloud";
  cloud_until: string | null;
  source: string | null;
  phones: number;
  last_seen_at: string | null;
};

const SOURCE: Record<string, string> = { paid: "Paid", founding: "Founding", comp: "Comp", extension: "Extension" };
const date = (v: string | null) =>
  !v ? "–" : v === "infinity" ? "No end" : new Date(v).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

async function Users({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw ?? "").trim().slice(0, 40);
  const filter = (await searchParams).plan;

  let query = admin.supabase.from("admin_cloud_users").select("*").limit(300);
  if (q) {
    const safe = q.replace(/[%,()*]/g, "");
    query = query.or(`name.ilike.%${safe}%,phone.ilike.%${safe.replace(/\s/g, "")}%`);
  }
  if (filter === "cloud" || filter === "free") query = query.eq("plan", filter);

  const [users, settings, kpis] = await Promise.all([
    query,
    admin.supabase.from("app_settings").select("key, value"),
    admin.supabase.from("admin_cloud_kpis").select("founding_used, founding_slots").maybeSingle(),
  ]);
  if (users.error) console.error("admin_cloud_users failed", users.error.message);
  const rows = (users.data ?? []) as UserRow[];
  const values = Object.fromEntries((settings.data ?? []).map((s) => [s.key, Number(s.value)])) as Record<string, number>;
  await admin.supabase.rpc("log_admin_action", { action: "view_cloud_users", target: q || null });

  return (
    <>
      <AdminHeader email={admin.email} role={admin.role} current="/admin/users" />
      <main className="container admin-main" id="main">
        <div className="admin-head">
          <div>
            <h1>Cloud users</h1>
            <p>
              Founding members: {kpis.data?.founding_used ?? 0} of {kpis.data?.founding_slots ?? 10} used
            </p>
          </div>
        </div>

        <form className="toolbar" role="search">
          <div className="input-wrap">
            <LuSearch aria-hidden />
            <input name="q" className="input" defaultValue={q} placeholder="Search name or mobile" aria-label="Search name or mobile" />
          </div>
          <select name="plan" className="input plain" defaultValue={typeof filter === "string" ? filter : ""} style={{ width: 160 }} aria-label="Plan">
            <option value="">All plans</option>
            <option value="cloud">Cloud</option>
            <option value="free">Free account</option>
          </select>
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>

        <section className="panel" aria-labelledby="users-h">
          <div className="panel-head">
            <h2 id="users-h">
              <LuUsers aria-hidden /> Accounts
            </h2>
            <span className="count">{rows.length}</span>
          </div>
          {rows.length === 0 ? (
            <div className="empty">
              <LuInbox aria-hidden /> No accounts match.
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Owner</th>
                    <th scope="col">Mobile</th>
                    <th scope="col">Plan</th>
                    <th scope="col">Source</th>
                    <th scope="col">Cloud until</th>
                    <th scope="col">Phones</th>
                    <th scope="col">Last seen</th>
                    <th scope="col">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((u) => (
                    <tr key={u.user_id}>
                      <td>
                        <Link href={`/admin/users/${u.user_id}`}>{u.name ?? "(no name)"}</Link>
                      </td>
                      <td>{formatPhone(u.phone)}</td>
                      <td>{u.plan === "cloud" ? <span className="badge badge-ok">Cloud</span> : <span className="badge">Free</span>}</td>
                      <td>{u.source ? SOURCE[u.source] ?? u.source : "–"}</td>
                      <td>{date(u.cloud_until)}</td>
                      <td>{u.phones}</td>
                      <td>{date(u.last_seen_at)}</td>
                      <td>{date(u.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {admin.role === "owner" && (
          <section className="panel" aria-labelledby="settings-h">
            <div className="panel-head">
              <h2 id="settings-h">
                <LuSettings aria-hidden /> Settings
              </h2>
            </div>
            <SettingsForm values={values} />
            <p className="panel-note">Changes apply to new sign-ins at once and to everyone within an hour (token refresh).</p>
          </section>
        )}
      </main>
    </>
  );
}

export default function AdminUsersPage({ searchParams }: PageProps<"/admin/users">) {
  return (
    <div className="admin-shell">
      <Suspense fallback={<div className="container admin-main"><div className="skeleton" style={{ height: 400 }} /></div>}>
        <Users searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
