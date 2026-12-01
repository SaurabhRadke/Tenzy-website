import type { Metadata } from "next";

import { AuthShell } from "@/components/auth-shell";

import { ForgotForm } from "./forgot-form";

export const metadata: Metadata = {
  title: "Reset your password",
  alternates: { canonical: "/forgot-password" },
  robots: { index: false, follow: true },
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Reset your password" lede="We'll send a code to your mobile number, then you choose a new password.">
      <ForgotForm />
    </AuthShell>
  );
}
