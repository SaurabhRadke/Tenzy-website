"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { LuCircleAlert, LuCircleCheck, LuEye, LuEyeOff, LuKeyRound, LuLoaderCircle } from "react-icons/lu";

import { PASSWORD_RULES } from "@/lib/phone";

export function FormMessage({ error, info }: { error?: string; info?: string }) {
  if (error)
    return (
      <p className="form-error" role="alert">
        <LuCircleAlert aria-hidden /> {error}
      </p>
    );
  if (info)
    return (
      <p className="form-ok" role="status">
        <LuCircleCheck aria-hidden /> {info}
      </p>
    );
  return null;
}

/** Submit button that shows a spinner while its form's action runs. */
export function SubmitButton({ children, pendingText, className = "btn btn-primary btn-block" }: { children: ReactNode; pendingText: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={pending} aria-busy={pending}>
      {pending ? (
        <>
          <LuLoaderCircle className="spin" aria-hidden /> {pendingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function PhoneField({ defaultValue, autoFocus }: { defaultValue?: string; autoFocus?: boolean }) {
  return (
    <div className="field">
      <label htmlFor="phone">Mobile number</label>
      <div className="input-wrap">
        <span className="prefix" aria-hidden>
          +91
        </span>
        <input
          id="phone"
          name="phone"
          className="input has-prefix"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={14}
          required
          autoFocus={autoFocus}
          defaultValue={defaultValue?.replace(/^\+91/, "")}
          placeholder="98765 43210"
        />
      </div>
    </div>
  );
}

export function PasswordField({
  name = "password",
  label = "Password",
  autoComplete = "current-password",
  showRules = false,
}: {
  name?: string;
  label?: string;
  autoComplete?: string;
  showRules?: boolean;
}) {
  const [show, setShow] = useState(false);
  const [value, setValue] = useState("");
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <div className="input-wrap">
        <LuKeyRound aria-hidden />
        <input
          id={name}
          name={name}
          type={show ? "text" : "password"}
          className="input has-reveal"
          required
          maxLength={72}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="••••••••"
        />
        <button type="button" className="reveal" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}>
          {show ? <LuEyeOff aria-hidden /> : <LuEye aria-hidden />}
        </button>
      </div>
      {showRules && (
        <ul className="checklist" aria-label="Password rules">
          {PASSWORD_RULES.map((r) => {
            const ok = r.test(value);
            return (
              <li key={r.id} className={ok ? "ok" : undefined}>
                {ok ? <LuCircleCheck aria-hidden /> : <LuCircleAlert aria-hidden />} {r.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function OtpField() {
  return (
    <div className="field">
      <label htmlFor="token">6-digit code</label>
      <input
        id="token"
        name="token"
        className="input otp-input"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]{6}"
        maxLength={6}
        required
        autoFocus
        placeholder="••••••"
      />
    </div>
  );
}

/** Seconds left before "resend" is allowed again. Remount (change `key`) to restart it. */
export function useCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  return left;
}
