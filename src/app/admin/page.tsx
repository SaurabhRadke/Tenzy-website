import type { Metadata } from "next";
import { Suspense } from "react";

import { Logo } from "@/components/logo";

import { Dashboard } from "./dashboard";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

function Loading() {
  return (
    <>
      <header className="admin-top">
        <div className="container">
          <div className="left">
            <Logo height={28} />
            <span className="admin-tag">Admin</span>
          </div>
        </div>
      </header>
      <div className="container admin-main" aria-busy="true">
        <p className="muted" style={{ marginBottom: 18 }}>
          Loading dashboard…
        </p>
        <div className="kpis">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="skeleton" />
          ))}
        </div>
        <div className="skeleton" style={{ height: 260, marginTop: 22 }} />
      </div>
    </>
  );
}

// The shell is static; everything that needs the admin's session streams in inside Suspense.
export default function AdminPage() {
  return (
    <div className="admin-shell">
      <Suspense fallback={<Loading />}>
        <Dashboard />
      </Suspense>
    </div>
  );
}
