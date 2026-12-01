"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { LuArrowRight } from "react-icons/lu";

import { FormMessage, PasswordField, PhoneField, SubmitButton } from "@/components/form-parts";

import { requestReset, setNewPassword, verifyReset, type AuthState } from "../actions";
import { VerifyStep } from "../verify-step";

export function ForgotForm() {
  const [sent, send] = useActionState<AuthState, FormData>(requestReset, { step: "form" });
  const [verified, verify] = useActionState<AuthState, FormData>(verifyReset, { step: "verify" });
  const [saved, save] = useActionState<AuthState, FormData>(setNewPassword, { step: "password" });
  const [dismissed, setDismissed] = useState<AuthState | null>(null);

  if (verified.step === "password") {
    return (
      <form action={save} className="form-stack">
        <PasswordField label="New password" autoComplete="new-password" showRules />
        <PasswordField name="confirm" label="Confirm new password" autoComplete="new-password" />
        <FormMessage error={saved.error} />
        <SubmitButton pendingText="Saving…">
          Save password <LuArrowRight aria-hidden />
        </SubmitButton>
      </form>
    );
  }

  if (sent.step === "verify" && dismissed !== sent) {
    const current = verified.error ? { ...sent, error: verified.error, info: undefined } : sent;
    return <VerifyStep state={current} action={verify} next="/account" purpose="reset" onChangeNumber={() => setDismissed(sent)} />;
  }

  return (
    <>
      <form action={send} className="form-stack">
        <PhoneField defaultValue={sent.phone} autoFocus />
        <FormMessage error={sent.error} />
        <SubmitButton pendingText="Sending code…">
          Send code <LuArrowRight aria-hidden />
        </SubmitButton>
      </form>
      <p className="auth-switch">
        Remembered it?{" "}
        <Link href="/login" className="link">
          Sign in
        </Link>
      </p>
    </>
  );
}
