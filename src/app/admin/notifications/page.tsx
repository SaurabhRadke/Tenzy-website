import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LuBellRing, LuHistory } from "react-icons/lu";

import { LANGUAGES } from "@/lib/i18n/languages";
import { OPEN_TARGETS } from "@/lib/push/draft";
import { getAdmin } from "@/lib/supabase/server";

import { AdminHeader } from "../admin-header";
import { AdminLoading } from "../admin-loading";
import { fmtDate, fmtNum, type Row, Table } from "../admin-ui";
import { PushForm, type PushDevice } from "./push-form";

export const metadata: Metadata = { title: "Notifications · Admin", robots: { index: false, follow: false } };

type DeviceRow = { id: string; owner_name: string | null; device_model: string | null; language: string; app_version: string | null };
type Audience = { languages?: string[]; older_than?: string; device?: string };

const languageName = (code: string) => LANGUAGES.find((l) => l.code === code)?.label ?? code;

function audienceLabel(a: Audience): string {
  if (a.device) return "One phone (test)";
  const who = a.older_than ? `Older than ${a.older_than}` : "Every phone";
  return a.languages ? `${who}, ${a.languages.map(languageName).join(", ")}` : who;
}

// Expo's reasons in plain words. Anything else is shown as it came.
const REASONS: Record<string, string> = {
  DeviceNotRegistered: "App removed from the phone",
  InvalidCredentials: "The Firebase key in Expo is missing or wrong",
  MismatchSenderId: "The Firebase key in Expo belongs to another project",
  MessageRateExceeded: "Too many messages to one phone",
};

async function Notifications() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  const shell = (content: React.ReactNode) => (
    <>
      <AdminHeader email={admin.email} role={admin.role} current="/admin/notifications" />
      <main className="container admin-main" id="main">
        <div className="admin-head">
          <div>
            <h1>Notifications</h1>
            <p>Send news to phones that have the Tenzy app and allow notifications.</p>
          </div>
        </div>
        {content}
      </main>
    </>
  );
  if (admin.role !== "owner") return shell(<div className="panel">Only the owner admin can send notifications.</div>);

  const [reach, devices, history] = await Promise.all([
    admin.supabase.rpc("admin_push_reach", { p_audience: {} }),
    admin.supabase.rpc("admin_push_devices"),
    admin.supabase.rpc("admin_push_history"),
  ]);
  const error = reach.error ?? devices.error ?? history.error;
  if (error) {
    console.error("Notifications page failed", error.code, error.message);
    return shell(
      <div className="panel" role="alert">
        {error.code === "PGRST202" ? (
          <p>
            <strong>One step is left.</strong> Open Supabase → SQL Editor, paste <code>supabase/push-notifications.sql</code> and press Run. Then
            reload this page.
          </p>
        ) : (
          <p>
            <strong>Could not load notifications.</strong> Please reload the page.
          </p>
        )}
      </div>,
    );
  }

  const options: PushDevice[] = ((devices.data ?? []) as DeviceRow[]).map((d) => ({
    id: d.id,
    label: [d.owner_name ?? `#${d.id.slice(0, 6)}`, d.device_model, languageName(d.language), d.app_version].filter(Boolean).join(" · "),
  }));
  const rows = (history.data ?? []) as Row[];

  return shell(
    <>
      <section className="panel" aria-labelledby="new-h">
        <div className="panel-head">
          <h2 id="new-h">
            <LuBellRing aria-hidden /> New notification
          </h2>
          <span className="count">{fmtNum(reach.data)} phones</span>
        </div>
        {options.length === 0 ? (
          <p>No phone is registered yet. A phone appears here after it opens the new app version and allows notifications.</p>
        ) : (
          <PushForm devices={options} />
        )}
      </section>

      <section className="panel" aria-labelledby="history-h">
        <div className="panel-head">
          <h2 id="history-h">
            <LuHistory aria-hidden /> Sent
          </h2>
          <span className="count">{rows.length}</span>
        </div>
        <Table
          rows={rows}
          columns={[
            { key: "created_at", label: "When", render: (r) => fmtDate(r.created_at) },
            { key: "title", label: "Message", render: (r) => <strong>{String(r.title)}</strong> },
            { key: "audience", label: "To", render: (r) => audienceLabel(r.audience as unknown as Audience) },
            { key: "open_target", label: "Opens", render: (r) => OPEN_TARGETS.find((o) => o.key === r.open_target)?.label ?? "–" },
            { key: "total", label: "Phones", render: (r) => fmtNum(r.total) },
            { key: "waiting", label: "Waiting", render: (r) => fmtNum(r.waiting) },
            { key: "accepted", label: "Sent", render: (r) => fmtNum(r.accepted) },
            { key: "delivered", label: "Delivered to Google", render: (r) => fmtNum(r.delivered) },
            { key: "failed", label: "Failed", render: (r) => fmtNum(r.failed) },
            { key: "top_error", label: "Main problem", render: (r) => (r.top_error ? (REASONS[String(r.top_error)] ?? String(r.top_error)) : "–") },
          ]}
        />
        <p className="panel-note">
          Google hands each message to the phone when it is online. “Delivered to Google” is checked about 15 minutes after sending; reload to see
          it. Phones where the app was removed are taken off the list.
        </p>
      </section>
    </>,
  );
}

export default function NotificationsPage() {
  return (
    <div className="admin-shell">
      <Suspense fallback={<AdminLoading />}>
        <Notifications />
      </Suspense>
    </div>
  );
}
