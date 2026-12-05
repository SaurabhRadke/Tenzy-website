import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthShell } from "@/components/auth-shell";
import { pageMetadata } from "@/lib/seo";

import { SignupForm } from "./signup-form";

export const metadata: Metadata = pageMetadata({
  ownImage: true,
  path: "/signup",
  title: "Create your Tenzy Cloud account",
  description: "Create a Tenzy Cloud account with your mobile number. The same account works in the app.",
});

export default function SignupPage() {
  return (
    <AuthShell title="Create your account" lede="One account for the app and this website. We verify your number with a code.">
      <Suspense fallback={<div className="skeleton" style={{ height: 420 }} />}>
        <SignupForm />
      </Suspense>
    </AuthShell>
  );
}
