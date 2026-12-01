"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { LuArrowRight, LuUserRound } from "react-icons/lu";

import { FormMessage, PasswordField, SubmitButton } from "@/components/form-parts";

import { T } from "@/components/i18n/t";
import { useI18n } from "@/lib/i18n/store";

import { signIn, verifyPhone, type AuthState } from "../actions";
import { useNext } from "../use-next";
import { VerifyStep } from "../verify-step";

export function LoginForm() {
  const next = useNext();
  const { t } = useI18n();
  const [state, action] = useActionState<AuthState, FormData>(signIn, { step: "form" });
  const [verify, verifyAction] = useActionState<AuthState, FormData>(verifyPhone, { step: "verify" });
  // "Change number" hides the code screen for this sign-in attempt only.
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
          <label htmlFor="identifier">{t("idLabel")}</label>
          <div className="input-wrap">
            <LuUserRound aria-hidden />
            <input
              id="identifier"
              name="identifier"
              className="input"
              required
              maxLength={120}
              autoFocus
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              defaultValue={state.phone?.replace(/^\+91/, "")}
              placeholder={t("idPh")}
            />
          </div>
        </div>
        <PasswordField label={t("password")} />
        <div className="form-row">
          <span />
          <Link href="/forgot-password" className="link">
            <T k="forgot" />
          </Link>
        </div>
        <FormMessage error={state.step === "form" ? state.error : undefined} />
        <SubmitButton pendingText={t("signingIn")}>
          <T k="signIn" /> <LuArrowRight aria-hidden />
        </SubmitButton>
      </form>
      <p className="auth-switch">
        <T k="newTo" />{" "}
        <Link href={`/signup${next !== "/account" ? `?next=${encodeURIComponent(next)}` : ""}`} className="link">
          <T k="create" />
        </Link>
      </p>
    </>
  );
}
