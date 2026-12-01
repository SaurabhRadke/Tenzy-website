"use client";

import { useActionState } from "react";
import { LuArrowRight, LuMail, LuShieldCheck } from "react-icons/lu";

import { FormMessage, PasswordField, SubmitButton } from "@/components/form-parts";

import { adminSignIn, adminSignOut, adminVerifyCode, type AdminLoginState, type VerifyState } from "./actions";

export function AdminLoginForm({ initial }: { initial: AdminLoginState }) {
  const [step, signIn] = useActionState<AdminLoginState, FormData>(adminSignIn, initial);
  const [verified, verify] = useActionState<VerifyState, FormData>(adminVerifyCode, {});

  if (step.step === "password") {
    return (
      <form action={signIn} className="form-stack">
        <div className="field">
          <label htmlFor="email">Email</label>
          <div className="input-wrap">
            <LuMail aria-hidden />
            <input id="email" name="email" type="email" className="input" required autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="you@example.com" />
          </div>
        </div>
        <PasswordField />
        <FormMessage error={step.error} />
        <SubmitButton pendingText="Signing in…">
          Continue <LuArrowRight aria-hidden />
        </SubmitButton>
      </form>
    );
  }

  return (
    <div className="form-stack">
      {step.step === "enroll" ? (
        <>
          <p className="muted">
            Admin access needs two-step sign-in. Scan this with Google Authenticator, Microsoft Authenticator or 1Password,
            then type the 6-digit code it shows.
          </p>
          <div className="qr-box">
            {/* eslint-disable-next-line @next/next/no-img-element -- data URL from Supabase, not an optimisable asset */}
            <img src={step.qr} alt="QR code for your authenticator app" />
            <code>{step.secret}</code>
          </div>
        </>
      ) : (
        <p className="muted">
          <LuShieldCheck aria-hidden style={{ display: "inline", width: 16, height: 16, verticalAlign: -3, marginRight: 6 }} />
          Enter the 6-digit code from your authenticator app.
        </p>
      )}
      <form action={verify} className="form-stack">
        <input type="hidden" name="factor" value={step.factorId} />
        <div className="field">
          <label htmlFor="code">Authenticator code</label>
          <input id="code" name="code" className="input otp-input" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required autoFocus placeholder="••••••" />
        </div>
        <FormMessage error={verified.factorId === step.factorId ? verified.error : step.error} />
        <SubmitButton pendingText="Checking…">
          Verify and open admin <LuArrowRight aria-hidden />
        </SubmitButton>
      </form>
      <form action={adminSignOut}>
        <button type="submit" className="text-btn">
          Use a different account
        </button>
      </form>
    </div>
  );
}
