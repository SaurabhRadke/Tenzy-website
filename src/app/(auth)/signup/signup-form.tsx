"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { LuArrowRight, LuUser } from "react-icons/lu";

import { FormMessage, PasswordField, PhoneField, SubmitButton } from "@/components/form-parts";

import { signUp, verifyPhone, type AuthState } from "../actions";
import { useNext } from "../use-next";
import { VerifyStep } from "../verify-step";

export function SignupForm() {
  const next = useNext();
  const [state, action] = useActionState<AuthState, FormData>(signUp, { step: "form" });
  const [verify, verifyAction] = useActionState<AuthState, FormData>(verifyPhone, { step: "verify" });
  const [dismissed, setDismissed] = useState<AuthState | null>(null);

  if (state.step === "verify" && dismissed !== state) {
    const current = verify.error ? { ...state, error: verify.error, info: undefined } : state;
    return <VerifyStep state={current} action={verifyAction} next={next} purpose="verify" onChangeNumber={() => setDismissed(state)} />;
  }

  return (
    <>
      <form action={action} className="form-stack">
        <input type="hidden" name="next" value={next} />
        <div className="field">
          <label htmlFor="name">Your name</label>
          <div className="input-wrap">
            <LuUser aria-hidden />
            <input id="name" name="name" className="input" autoComplete="name" maxLength={80} placeholder="Ramesh Patil" />
          </div>
        </div>
        <PhoneField defaultValue={state.phone} />
        <PasswordField autoComplete="new-password" showRules />
        <PasswordField name="confirm" label="Confirm password" autoComplete="new-password" />
        <label className="form-row" style={{ justifyContent: "flex-start", gap: 10 }}>
          <input type="checkbox" name="terms" required />
          <span className="muted">
            I agree to the{" "}
            <Link href="/terms" className="link" target="_blank">
              terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="link" target="_blank">
              privacy policy
            </Link>
            .
          </span>
        </label>
        <FormMessage error={state.step === "form" ? state.error : undefined} />
        <SubmitButton pendingText="Creating account…">
          Create account <LuArrowRight aria-hidden />
        </SubmitButton>
      </form>
      <p className="auth-switch">
        Already have an account?{" "}
        <Link href={`/login${next !== "/account" ? `?next=${encodeURIComponent(next)}` : ""}`} className="link">
          Sign in
        </Link>
      </p>
    </>
  );
}
