import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthShell } from "@/components/auth-shell";

import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Create your Tenzy Cloud account",
  description: "Create a Tenzy Cloud account with your mobile number. The same account works in the app.",
  alternates: { canonical: "/signup" },
};

export default function SignupPage() {
  return (
    <AuthShell title="Create your account" lede="One account for the app and this website. We verify your number with a code.">
      <Suspense fallback={<div className="skeleton" style={{ height: 420 }} />}>
        <SignupForm />
      </Suspense>
    </AuthShell>
  );
}
