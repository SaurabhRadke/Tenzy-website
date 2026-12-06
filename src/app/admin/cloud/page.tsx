import type { Metadata } from "next";
import { Suspense } from "react";

import { AdminLoading } from "../admin-loading";
import { CloudDashboard } from "../cloud-dashboard";

export const metadata: Metadata = { title: "Cloud · Admin", robots: { index: false, follow: false } };

export default function AdminCloudPage() {
  return (
    <div className="admin-shell">
      <Suspense fallback={<AdminLoading />}>
        <CloudDashboard />
      </Suspense>
    </div>
  );
}
