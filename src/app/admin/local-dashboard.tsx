import Link from "next/link";
import { redirect } from "next/navigation";
import {
  LuActivity,
  LuBedDouble,
  LuBellRing,
  LuBug,
  LuBuilding2,
  LuCalendarDays,
  LuChartColumn,
  LuCloud,
  LuDoorOpen,
  LuGlobe,
  LuLanguages,
  LuLayoutGrid,
  LuMapPin,
  LuShieldCheck,
  LuSmartphone,
  LuSparkles,
  LuTrash2,
  LuTrendingUp,
  LuUserCheck,
  LuUsers,
} from "react-icons/lu";

import { cloudEnabled } from "@/lib/features";
import { getAdmin } from "@/lib/supabase/server";

import { resolveDeletion } from "./actions";
import { AdminHeader } from "./admin-header";
import { BAND_LABEL, Distribution, Empty, fmtDate, fmtNum, type Row, type Stat, Table } from "./admin-ui";

const RECENT_COUNT = 10;
const DAY_MS = 24 * 60 * 60 * 1000;

const shortDay = (v: unknown) =>
  typeof v === "string" ? new Date(v).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "";

// Local app only: installs of the free offline app and what they report (consented counts, never tenant details).
// Tenzy Cloud accounts and billing live on /admin/cloud and are not read here.
export async function LocalDashboard() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  const db = admin.supabase;

  const [kpis, growth, languages, platforms, states, cities, types, layouts, owners, features, errors, deletions, waitlist] =
    await Promise.all([
      db.from("admin_kpis").select("*").maybeSingle(),
      db.from("admin_growth_daily").select("*").order("day", { ascending: false }).limit(14),
      db.from("admin_by_language").select("*"),
      db.from("admin_by_platform").select("*"),
      db.from("admin_by_state").select("*").limit(20),
      db.from("admin_by_city").select("*").limit(20),
      db.from("admin_by_property_type").select("*"),
      db.from("admin_by_layout").select("*"),
      db.from("admin_owner_list").select("*").limit(200),
      db.from("admin_feature_use").select("*"),
      db.from("admin_errors_top").select("*").limit(20),
      db.from("deletion_requests").select("*").eq("status", "pending").order("requested_at"),
      db
        .from("waitlist")
        .select("contact, property_kind, source, created_at", { count: "exact" })
        .order("created_at", { ascending: false })
        .limit(200),
    ]);
  for (const r of [kpis, growth, owners, waitlist]) if (r.error) console.error("Admin view failed", r.error.message);

  // Owners with contact details are visible to the owner role; record that they were viewed.
  if (admin.role === "owner") await db.rpc("log_admin_action", { action: "view_owner_list", target: null });

  const k = (kpis.data ?? {}) as Row;
  const growthRows = (growth.data ?? []) as Row[];
  const ownerRows = (owners.data ?? []) as Row[];
  const deletionRows = (deletions.data ?? []) as Row[];
  const featureRows = (features.data ?? []) as Row[];
  const errorRows = (errors.data ?? []) as Row[];
  const waitlistRows = (waitlist.data ?? []) as Row[];

  const occupancy = Number(k.beds) > 0 ? Math.round((Number(k.beds_filled) / Number(k.beds)) * 100) : 0;
  const pending = Number(k.pending_deletions) || 0;
  const installs = Number(k.installs) || 0;

  // growth is newest first: [0] is today, the first seven rows are the last week.
  const newToday = Number(growthRows[0]?.new_installs) || 0;
  const newWeek = growthRows.slice(0, 7).reduce((sum, d) => sum + (Number(d.new_installs) || 0), 0);
  const days = [...growthRows].reverse();
  const maxNew = Math.max(1, ...days.map((d) => Number(d.new_installs) || 0));

  // "Recently active" is read from the install list itself, newest sighting first.
  const recent = [...ownerRows]
    .filter((r) => typeof r.last_seen_at === "string")
    .sort((a, b) => Date.parse(String(b.last_seen_at)) - Date.parse(String(a.last_seen_at)))
    .slice(0, RECENT_COUNT);
  const now = new Date().getTime();
  const seenAgo = (v: unknown) => {
    const d = Math.floor((now - Date.parse(String(v))) / DAY_MS);
    return d <= 0 ? "Today" : d === 1 ? "Yesterday" : `${d} days ago`;
  };

  const stats: Stat[] = [
    { label: "Installs", value: fmtNum(k.installs), icon: LuSmartphone, accent: true },
    { label: "New today", value: fmtNum(newToday), icon: LuSparkles },
    { label: "New 7 days", value: fmtNum(newWeek), icon: LuTrendingUp },
    { label: "Active today", value: fmtNum(k.dau), icon: LuActivity },
    { label: "Active 7 days", value: fmtNum(k.wau), icon: LuActivity },
    { label: "Active 30 days", value: fmtNum(k.mau), icon: LuCalendarDays },
    { label: "Shared contact", value: fmtNum(k.owners_with_contact), icon: LuUserCheck },
    { label: "Properties", value: fmtNum(k.properties), icon: LuBuilding2 },
    { label: "Rooms", value: fmtNum(k.rooms), icon: LuDoorOpen },
    { label: "Beds", value: fmtNum(k.beds), icon: LuBedDouble },
    { label: "Tenants now", value: fmtNum(k.tenants_current), icon: LuUsers },
    { label: "Pending deletions", value: fmtNum(k.pending_deletions), icon: LuTrash2, warn: pending > 0 },
  ];

  return (
    <>
      <AdminHeader email={admin.email} role={admin.role} current="/admin" />

      <main className="container admin-main" id="main">
        <div className="admin-head">
          <div>
            <h1>Local app</h1>
            <p>
              <LuShieldCheck aria-hidden /> Installs of the free offline app and what they report. Counts only: tenant
              details never reach this server.
            </p>
          </div>
        </div>

        <nav className="admin-nav" aria-label="Dashboard sections">
          <a href="#recent">
            <LuActivity aria-hidden /> Recently active
          </a>
          <a href="#growth">
            <LuTrendingUp aria-hidden /> Growth
          </a>
          <a href="#installs">
            <LuUsers aria-hidden /> Installs
          </a>
          <a href="#where">
            <LuGlobe aria-hidden /> Where and what
          </a>
          <a href="#features">
            <LuSparkles aria-hidden /> Feature use
          </a>
          <a href="#errors">
            <LuBug aria-hidden /> Errors
          </a>
          <a href="#waitlist">
            <LuBellRing aria-hidden /> Waitlist
          </a>
          <a href="#deletions">
            <LuTrash2 aria-hidden /> Deletions{pending > 0 ? ` (${pending})` : ""}
          </a>
          {cloudEnabled && (
            <Link href="/admin/cloud">
              <LuCloud aria-hidden /> Cloud →
            </Link>
          )}
        </nav>

        {installs === 0 && !kpis.error && (
          <div className="panel" role="status">
            <p>
              <strong>No installs have reported yet.</strong> The app only reports when it was built with the same
              Supabase project this dashboard reads, and Supabase has anonymous sign-ins turned on. Run{" "}
              <code>npm run check:telemetry</code> in the app project to test the connection.
            </p>
          </div>
        )}
        {kpis.error && (
          <div className="panel" role="alert">
            <p>
              <strong>Could not read install data.</strong> {kpis.error.message}
            </p>
          </div>
        )}

        <h2 className="section-title">
          <LuSmartphone aria-hidden /> Installs and activity
        </h2>
        <div className="kpis">
          <div className="kpi hero-kpi">
            <div className="kpi-top">
              Occupancy
              <span className="ico">
                <LuBedDouble aria-hidden />
              </span>
            </div>
            <strong>{occupancy}%</strong>
            <div className="occ-bar" role="meter" aria-label="Occupancy" aria-valuemin={0} aria-valuemax={100} aria-valuenow={occupancy}>
              <i style={{ width: `${occupancy}%` }} />
            </div>
            <span style={{ fontSize: "0.86rem", color: "var(--on-night-muted)" }}>
              {fmtNum(k.beds_filled)} of {fmtNum(k.beds)} beds filled
            </span>
          </div>
          {stats.map((s) => (
            <div key={s.label} className={s.accent ? "kpi accent" : s.warn ? "kpi warn" : "kpi"}>
              <div className="kpi-top">
                {s.label}
                <span className="ico">
                  <s.icon aria-hidden />
                </span>
              </div>
              <strong>{s.value}</strong>
            </div>
          ))}
        </div>

        <section className="panel" id="recent" aria-labelledby="recent-h">
          <div className="panel-head">
            <h2 id="recent-h">
              <LuActivity aria-hidden /> Recently active
            </h2>
            <span className="count">{recent.length}</span>
          </div>
          <Table
            rows={recent}
            columns={[
              {
                key: "name",
                label: "Owner",
                render: (r) =>
                  r.has_contact ? <strong>{r.name ?? "(hidden)"}</strong> : <span className="muted">#{String(r.install_id).slice(0, 6)}</span>,
              },
              { key: "city", label: "Place", render: (r) => [r.city, r.state].filter(Boolean).join(", ") || "–" },
              { key: "app", label: "App", render: (r) => <span className="muted">{`${r.platform ?? "?"} · ${r.app_version ?? "?"}`}</span> },
              { key: "tenants_current", label: "Tenants" },
              { key: "last_seen_at", label: "Last seen", render: (r) => `${seenAgo(r.last_seen_at)} · ${fmtDate(r.last_seen_at)}` },
            ]}
          />
          <p className="panel-note">The {RECENT_COUNT} installs that reported most recently.</p>
        </section>

        <section className="panel" id="growth" aria-labelledby="growth-h">
          <div className="panel-head">
            <h2 id="growth-h">
              <LuTrendingUp aria-hidden /> Last 14 days
            </h2>
          </div>
          {days.length === 0 ? (
            <Empty />
          ) : (
            <>
              <p className="chart-caption">New installs per day · peak {fmtNum(maxNew)}</p>
              <div className="columns" role="img" aria-label="New installs per day for the last 14 days">
                {days.map((d, i) => {
                  const v = Number(d.new_installs) || 0;
                  return (
                    <span key={i} className="col" title={`${shortDay(d.day)}: ${fmtNum(v)} new · ${fmtNum(d.active_installs)} active`}>
                      <i style={{ height: `${(v / maxNew) * 100}%` }} />
                    </span>
                  );
                })}
              </div>
              <div className="col-axis">
                <span>{shortDay(days[0]?.day)}</span>
                <span>{shortDay(days[days.length - 1]?.day)}</span>
              </div>
              <details className="raw">
                <summary>Show table</summary>
                <Table
                  rows={growthRows}
                  columns={[
                    { key: "day", label: "Day" },
                    { key: "new_installs", label: "New installs" },
                    { key: "active_installs", label: "Active installs" },
                  ]}
                />
              </details>
            </>
          )}
        </section>

        <section className="panel" id="installs" aria-labelledby="installs-h">
          <div className="panel-head">
            <h2 id="installs-h">
              <LuUsers aria-hidden /> All installs
            </h2>
            <span className="count">{ownerRows.length}</span>
          </div>
          {admin.role === "viewer" && <p className="chart-caption">Contact details are hidden for the viewer role.</p>}
          <Table
            rows={ownerRows}
            columns={[
              {
                key: "name",
                label: "Owner",
                render: (r) =>
                  r.has_contact ? <strong>{r.name ?? "(hidden)"}</strong> : <span className="muted">#{String(r.install_id).slice(0, 6)}</span>,
              },
              { key: "mobile", label: "Mobile", render: (r) => r.mobile ?? "–" },
              { key: "email", label: "Email", render: (r) => r.email ?? "–" },
              { key: "city", label: "Place", render: (r) => [r.city, r.state].filter(Boolean).join(", ") || "–" },
              { key: "properties_total", label: "Properties" },
              { key: "rooms_total", label: "Rooms" },
              { key: "beds", label: "Beds filled", render: (r) => (r.beds_total == null ? "–" : `${r.beds_filled}/${r.beds_total}`) },
              { key: "tenants_current", label: "Tenants" },
              { key: "rent_roll_band", label: "Rent / month", render: (r) => BAND_LABEL[String(r.rent_roll_band)] ?? "–" },
              { key: "app", label: "App", render: (r) => <span className="muted">{`${r.platform ?? "?"} · ${r.app_version ?? "?"} · ${r.app_language ?? "?"}`}</span> },
              { key: "last_seen_at", label: "Last seen", render: (r) => fmtDate(r.last_seen_at) },
            ]}
          />
        </section>

        <div id="where" style={{ scrollMarginTop: 84, display: "grid", gap: 16 }}>
          <h2 className="section-title">
            <LuGlobe aria-hidden /> Where and what
          </h2>
          <div className="panels-grid">
            <Distribution title="Languages" icon={LuLanguages} rows={(languages.data ?? []) as Row[]} labelKey="language" valueKey="installs" labelName="Language" valueName="Installs" />
            <Distribution title="Platforms" icon={LuSmartphone} rows={(platforms.data ?? []) as Row[]} labelKey="platform" valueKey="installs" labelName="Platform" valueName="Installs" />
            <Distribution title="States" icon={LuMapPin} rows={(states.data ?? []) as Row[]} labelKey="state" valueKey="owners" labelName="State" valueName="Owners" />
            <Distribution title="Cities" icon={LuBuilding2} rows={(cities.data ?? []) as Row[]} labelKey="city" valueKey="owners" labelName="City" valueName="Owners" />
            <Distribution title="Property types" icon={LuChartColumn} rows={(types.data ?? []) as Row[]} labelKey="property_type" valueKey="properties" labelName="Type" valueName="Properties" />
            <Distribution title="Floor shapes" icon={LuLayoutGrid} rows={(layouts.data ?? []) as Row[]} labelKey="layout" valueKey="floors" labelName="Shape" valueName="Floors" />
          </div>
        </div>

        <section className="panel" id="features" aria-labelledby="features-h">
          <div className="panel-head">
            <h2 id="features-h">
              <LuSparkles aria-hidden /> Feature use
            </h2>
            <span className="count">{featureRows.length}</span>
          </div>
          <Table
            rows={featureRows}
            columns={[
              { key: "name", label: "Event", render: (r) => <code>{String(r.name ?? "–")}</code> },
              { key: "last_7_days", label: "7 days" },
              { key: "last_30_days", label: "30 days" },
              { key: "installs_30_days", label: "Installs (30 days)" },
            ]}
          />
        </section>

        <section className="panel" id="errors" aria-labelledby="errors-h">
          <div className="panel-head">
            <h2 id="errors-h">
              <LuBug aria-hidden /> Errors (30 days)
            </h2>
            <span className="count">{errorRows.length}</span>
          </div>
          <Table
            rows={errorRows}
            columns={[
              { key: "message", label: "Message", render: (r) => <code style={{ fontSize: "0.82rem" }}>{String(r.message ?? "–")}</code> },
              { key: "app_version", label: "Version" },
              { key: "count", label: "Count" },
              { key: "last_seen", label: "Last", render: (r) => fmtDate(r.last_seen) },
            ]}
          />
        </section>

        <section className="panel" id="waitlist" aria-labelledby="waitlist-h">
          <div className="panel-head">
            <h2 id="waitlist-h">
              <LuBellRing aria-hidden /> Waitlist
            </h2>
            <span className="count">{waitlist.count ?? 0}</span>
          </div>
          {waitlist.error ? (
            <p className="chart-caption">Could not load the waitlist.</p>
          ) : (
            <Table
              rows={waitlistRows}
              columns={[
                { key: "contact", label: "Mobile / email" },
                { key: "property_kind", label: "Rents out" },
                { key: "source", label: "Signed up on" },
                { key: "created_at", label: "Joined", render: (r) => fmtDate(r.created_at) },
              ]}
            />
          )}
          <p className="panel-note">Shows the newest 200 sign-ups.</p>
        </section>

        <section className="panel" id="deletions" aria-labelledby="deletions-h">
          <div className="panel-head">
            <h2 id="deletions-h">
              <LuTrash2 aria-hidden /> Deletion requests
            </h2>
            <span className="count">{deletionRows.length} pending</span>
          </div>
          <Table
            rows={deletionRows}
            columns={[
              { key: "source", label: "From" },
              { key: "who", label: "Install / contact", render: (r) => String(r.install_id ?? r.contact ?? "–") },
              { key: "requested_at", label: "Requested", render: (r) => fmtDate(r.requested_at) },
              {
                key: "act",
                label: "",
                render: (r) =>
                  admin.role === "owner" ? (
                    <form action={resolveDeletion} className="row-actions">
                      <input type="hidden" name="id" value={String(r.id)} />
                      <button type="submit" name="approve" value="true" className="btn btn-danger btn-sm">
                        Delete now
                      </button>
                      <button type="submit" name="approve" value="false" className="btn btn-outline btn-sm">
                        Reject
                      </button>
                    </form>
                  ) : (
                    "–"
                  ),
              },
            ]}
          />
          <p className="panel-note">
            App requests delete themselves 30 days after the request. Website requests carry a mobile or email; find the
            matching install above, then use &quot;Delete now&quot;.
          </p>
        </section>
      </main>
    </>
  );
}
