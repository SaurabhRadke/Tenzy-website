import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { AuthShell } from "@/components/auth-shell";
import { nextMfaStep } from "@/lib/admin-mfa";
import { getAdminSession } from "@/lib/supabase/server";

import type { AdminLoginState } from "./actions";
import { AdminLoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

// Picks up where the admin left off: already in → /admin; password done but no code yet → the code step.
async function AdminLogin() {
  const session = await getAdminSession();
  if (session.state === "ok") redirect("/admin");
  let initial: AdminLoginState = { step: "password" };
  if (session.state === "needs_mfa") {
    const next = await nextMfaStep(session.supabase);
    initial = next.step === "error" ? { step: "password", error: next.error } : next;
  }
  if (session.state === "not_admin") {
    await session.supabase.auth.signOut();
    initial = { step: "password", error: "This account has no admin access." };
  }
  return <AdminLoginForm initial={initial} />;
}

export default function AdminLoginPage() {
  return (
    <AuthShell title="Admin sign in" lede="For the Tenzy team only. Every sign-in needs your authenticator app.">
      <Suspense fallback={<div className="skeleton" style={{ height: 260 }} />}>
        <AdminLogin />
      </Suspense>
    </AuthShell>
  );
}
