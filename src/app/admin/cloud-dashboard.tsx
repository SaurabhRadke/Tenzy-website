import Link from "next/link";
import { redirect } from "next/navigation";
import { LuArrowRight, LuCloud, LuCreditCard, LuIndianRupee, LuInfo, LuSparkles, LuTrendingUp, LuTriangleAlert, LuUsers } from "react-icons/lu";

import { cloudEnabled } from "@/lib/features";
import { formatPhone } from "@/lib/phone";
import { getAdmin } from "@/lib/supabase/server";

import { AdminHeader } from "./admin-header";
import { fmtDate, fmtNum, Kpis, type Row, type Stat, Table } from "./admin-ui";

const RECENT_SIGNUPS = 10;

// Tenzy Cloud only: paid accounts and billing. Installs of the free local app live on /admin and are not read here.
export async function CloudDashboard() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  const db = admin.supabase;

  const [kpis, recent] = await Promise.all([
    db.from("admin_cloud_kpis").select("*").maybeSingle(),
    db.from("admin_cloud_users").select("*").order("created_at", { ascending: false }).limit(RECENT_SIGNUPS),
  ]);
  for (const r of [kpis, recent]) if (r.error) console.error("Admin cloud view failed", r.error.message);

  const c = (kpis.data ?? {}) as Row;
  const stats: Stat[] = [
    { label: "Cloud users", value: fmtNum(c.cloud_users), icon: LuCloud, accent: true },
    { label: "Paying", value: fmtNum(c.paying_users), icon: LuCreditCard },
    { label: "MRR", value: `₹${fmtNum(c.mrr_rupees)}`, icon: LuIndianRupee },
    { label: "Free accounts", value: fmtNum(c.free_accounts), icon: LuUsers },
    { label: "New this week", value: fmtNum(c.new_this_week), icon: LuTrendingUp },
    { label: "Founding slots", value: `${fmtNum(c.founding_used)} / ${fmtNum(c.founding_slots ?? 10)}`, icon: LuSparkles },
    { label: "Failed payments (30d)", value: fmtNum(c.failed_payments_30d), icon: LuTriangleAlert, warn: Number(c.failed_payments_30d) > 0 },
  ];
  const signups = (recent.data ?? []) as Row[];

  return (
    <>
      <AdminHeader email={admin.email} role={admin.role} current="/admin/cloud" />

      <main className="container admin-main" id="main">
        <div className="admin-head">
          <div>
            <h1>Tenzy Cloud</h1>
            <p>
              <LuCloud aria-hidden /> Paid accounts, billing and founding members. Separate from the local app installs.
            </p>
          </div>
        </div>

        {!cloudEnabled && (
          <div className="panel" role="status">
            <p>
              <LuInfo aria-hidden /> <strong>Tenzy Cloud is switched off.</strong> Numbers stay at zero until Cloud opens
              (<code>cloudEnabled</code> in <code>src/lib/features.ts</code>). Local app installs are on the{" "}
              <Link href="/admin">Local app</Link> tab.
            </p>
          </div>
        )}
        {kpis.error && (
          <div className="panel" role="alert">
            <p>
              <strong>Could not read Cloud data.</strong> {kpis.error.message}
            </p>
          </div>
        )}

        <Kpis stats={stats} />

        <section className="panel" aria-labelledby="signups-h">
          <div className="panel-head">
            <h2 id="signups-h">
              <LuUsers aria-hidden /> Newest accounts
            </h2>
            <Link href="/admin/users" className="btn btn-outline btn-sm">
              All cloud users <LuArrowRight aria-hidden />
            </Link>
          </div>
          <Table
            rows={signups}
            columns={[
              { key: "name", label: "Owner", render: (r) => <Link href={`/admin/users/${r.user_id}`}>{String(r.name ?? "(no name)")}</Link> },
              { key: "phone", label: "Mobile", render: (r) => formatPhone(String(r.phone ?? "")) },
              { key: "plan", label: "Plan", render: (r) => (r.plan === "cloud" ? <span className="badge badge-ok">Cloud</span> : <span className="badge">Free</span>) },
              { key: "created_at", label: "Joined", render: (r) => fmtDate(r.created_at) },
            ]}
          />
        </section>
      </main>
    </>
  );
}
