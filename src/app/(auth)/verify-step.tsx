"use client";

import { useActionState } from "react";
import { LuArrowRight } from "react-icons/lu";

import { FormMessage, OtpField, SubmitButton, useCountdown } from "@/components/form-parts";
import { formatPhone } from "@/lib/phone";

import { resendCode, type AuthState } from "./actions";

const RESEND_AFTER = 30;

/** The 6-digit code screen, shared by sign up, sign in (unverified number) and forgot password. */
export function VerifyStep({
  state,
  action,
  next,
  purpose,
  onChangeNumber,
}: {
  state: AuthState;
  action: (form: FormData) => void;
  next: string;
  purpose: "verify" | "reset";
  onChangeNumber: () => void;
}) {
  const [resent, resend] = useActionState<AuthState, FormData>(resendCode, { step: "verify" });
  const message = resent.error || resent.info ? resent : state;

  return (
    <div className="form-stack">
      <p className="muted">
        Code sent to <strong>{formatPhone(state.phone)}</strong>.{" "}
        <button type="button" className="text-btn" onClick={onChangeNumber}>
          Change number
        </button>
      </p>
      <form action={action} className="form-stack">
        <input type="hidden" name="phone" value={state.phone ?? ""} />
        <input type="hidden" name="next" value={next} />
        <OtpField />
        <FormMessage error={message.error} info={message.info} />
        <SubmitButton pendingText="Checking…">
          Verify <LuArrowRight aria-hidden />
        </SubmitButton>
      </form>
      <form action={resend} className="form-row">
        <input type="hidden" name="phone" value={state.phone ?? ""} />
        <input type="hidden" name="purpose" value={purpose} />
        <span className="muted">Didn&apos;t get it?</span>
        {/* A new key restarts the timer after each resend. */}
        <ResendButton key={JSON.stringify(resent)} />
      </form>
    </div>
  );
}

function ResendButton() {
  const left = useCountdown(RESEND_AFTER);
  return (
    <button type="submit" className="text-btn" disabled={left > 0}>
      {left > 0 ? `Resend in ${left}s` : "Resend code"}
    </button>
  );
}
