import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthShell } from "@/components/auth-shell";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { T } from "@/components/i18n/t";

import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Tenzy Cloud account with your email or mobile number and password.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <AuthShell title={<T k="signIn" />} lede={<T k="loginLede" />}>
      <LanguageSwitcher />
      <Suspense fallback={<div className="skeleton" style={{ height: 260 }} />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
