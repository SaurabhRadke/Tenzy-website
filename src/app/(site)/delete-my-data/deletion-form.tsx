"use client";

import { useActionState } from "react";
import { LuCircleAlert, LuCircleCheck, LuLoaderCircle, LuTrash2, LuUser } from "react-icons/lu";

import { requestDeletion, type DeletionState } from "./actions";

export function DeletionForm() {
  const [state, action, pending] = useActionState<DeletionState, FormData>(requestDeletion, { status: "idle" });

  if (state.status === "sent") {
    return (
      <div className="success" role="status">
        <span className="ico">
          <LuCircleCheck aria-hidden />
        </span>
        <h3>Request received</h3>
        <p>We will delete your data within 30 days.</p>
      </div>
    );
  }
  return (
    <form action={action} className="form-stack" noValidate>
      <div className="field">
        <label htmlFor="contact">Mobile number or email</label>
        <div className="input-wrap">
          <LuUser aria-hidden />
          <input
            id="contact"
            name="contact"
            className="input"
            required
            maxLength={120}
            autoComplete="email"
            placeholder="98765 43210 or you@example.com"
            aria-invalid={state.status === "error"}
            aria-describedby={state.status === "error" ? "contact-error" : undefined}
          />
        </div>
      </div>
      {state.status === "error" && (
        <p id="contact-error" className="form-error" role="alert">
          <LuCircleAlert aria-hidden /> {state.message}
        </p>
      )}
      <button type="submit" className="btn btn-primary btn-block" disabled={pending}>
        {pending ? <LuLoaderCircle className="spin" aria-hidden /> : <LuTrash2 aria-hidden />}
        {pending ? "Sending…" : "Request deletion"}
      </button>
    </form>
  );
}
