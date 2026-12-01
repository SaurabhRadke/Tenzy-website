"use client";

import { useActionState, useId } from "react";
import { LuArrowRight, LuCircleAlert, LuCircleCheck, LuLoaderCircle } from "react-icons/lu";

import { useI18n } from "@/lib/i18n/store";
import { WAITLIST_KINDS } from "@/lib/launch";

import { joinWaitlist, type WaitlistState } from "./actions";

const KIND_KEYS = { pg: "kPg", hostel: "kHostel", flats: "kFlats", house: "kHouse", shops: "kShops", other: "kOther" } as const;

// Early-access sign-up. `source` records which page it was on (letters, digits, dashes).
export function WaitlistForm({ source }: { source: string }) {
  const [state, action, pending] = useActionState<WaitlistState, FormData>(joinWaitlist, { status: "idle" });
  const id = useId();
  const { t } = useI18n();
  const copy = {
    contactLabel: t("contact"),
    contactPlaceholder: t("contactPh"),
    kindLabel: t("rent"),
    kindAny: t("choose"),
    submit: t("notify"),
    pending: t("adding"),
    joinedTitle: t("joined"),
    joinedText: t("joinedText"),
    privacy: t("privacy"),
  };

  if (state.status === "joined") {
    return (
      <div className="waitlist-done" role="status">
        <span className="ico">
          <LuCircleCheck aria-hidden />
        </span>
        <div>
          <strong>{copy.joinedTitle}</strong>
          <p>{copy.joinedText}</p>
        </div>
      </div>
    );
  }

  const errorId = `${id}-error`;
  return (
    <form action={action} className="waitlist-form" noValidate>
      <input type="hidden" name="source" value={source} />
      {/* Honeypot: people never see or fill this. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="waitlist-row">
        <div className="field grow">
          <label htmlFor={`${id}-contact`}>{copy.contactLabel}</label>
          <input
            id={`${id}-contact`}
            name="contact"
            className="input"
            required
            maxLength={120}
            inputMode="email"
            autoComplete="email"
            placeholder={copy.contactPlaceholder}
            aria-invalid={state.status === "error"}
            aria-describedby={state.status === "error" ? errorId : undefined}
          />
        </div>
        <div className="field">
          <label htmlFor={`${id}-kind`}>{copy.kindLabel}</label>
          <select id={`${id}-kind`} name="kind" className="input select" defaultValue="">
            <option value="">{copy.kindAny}</option>
            {WAITLIST_KINDS.map((k) => (
              <option key={k.value} value={k.value}>
                {t(KIND_KEYS[k.value])}
              </option>
            ))}
          </select>
        </div>
      </div>
      {state.status === "error" && (
        <p id={errorId} className="form-error" role="alert">
          <LuCircleAlert aria-hidden /> {state.message}
        </p>
      )}
      <button type="submit" className="btn btn-primary btn-lg btn-block magnetic" disabled={pending}>
        {pending ? <LuLoaderCircle className="spin" aria-hidden /> : null}
        {pending ? copy.pending : copy.submit}
        {!pending && <LuArrowRight aria-hidden />}
      </button>
      <p className="waitlist-fine">{copy.privacy}</p>
    </form>
  );
}
