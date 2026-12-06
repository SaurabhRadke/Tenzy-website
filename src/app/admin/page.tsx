import type { Metadata } from "next";
import { Suspense } from "react";

import { AdminLoading } from "./admin-loading";
import { LocalDashboard } from "./local-dashboard";

export const metadata: Metadata = { title: "Local app · Admin", robots: { index: false, follow: false } };

// The shell is static; everything that needs the admin's session streams in inside Suspense.
export default function AdminPage() {
  return (
    <div className="admin-shell">
      <Suspense fallback={<AdminLoading />}>
        <LocalDashboard />
      </Suspense>
    </div>
  );
}
