"use client";

import { useActionState } from "react";
import { LuGift, LuSave } from "react-icons/lu";

import { FormMessage, SubmitButton } from "@/components/form-parts";

import { grantCloud, saveSettings, type AdminActionState } from "./actions";

export function GrantForm({ userId, foundingLeft, isFounding }: { userId: string; foundingLeft: number; isFounding: boolean }) {
  const [state, action] = useActionState<AdminActionState, FormData>(grantCloud, {});
  const canFound = foundingLeft > 0 && !isFounding;
  return (
    <form action={action} className="grant-form">
      <input type="hidden" name="user" value={userId} />
      <div className="field">
        <label htmlFor="kind">Kind</label>
        <select id="kind" name="kind" className="input plain" defaultValue={canFound ? "founding" : "comp"}>
          <option value="founding" disabled={!canFound}>
            Founding member {isFounding ? "(already)" : `(${foundingLeft} left)`}
          </option>
          <option value="comp">Free Cloud (comp)</option>
          <option value="extension">Extension</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="months">Duration</label>
        <select id="months" name="months" className="input plain" defaultValue="12">
          <option value="1">1 month</option>
          <option value="3">3 months</option>
          <option value="6">6 months</option>
          <option value="12">12 months</option>
          <option value="none">No end date</option>
        </select>
      </div>
      <div className="field full">
        <label htmlFor="reason">Reason (optional)</label>
        <input id="reason" name="reason" className="input plain" maxLength={300} placeholder="Early tester from Pune" />
      </div>
      <div className="full form-stack">
        <FormMessage error={state.error} info={state.info} />
        <SubmitButton pendingText="Giving…" className="btn btn-accent">
          <LuGift aria-hidden /> Give free Cloud
        </SubmitButton>
      </div>
    </form>
  );
}

export function SettingsForm({ values }: { values: Record<string, number> }) {
  const [state, action] = useActionState<AdminActionState, FormData>(saveSettings, {});
  const fields: [string, string][] = [
    ["founding_slots", "Founding slots"],
    ["free_property_limit", "Free property limit"],
    ["device_limit", "Phones per account"],
    ["grace_days", "Payment grace days"],
  ];
  return (
    <form action={action} className="form-stack">
      <div className="settings-form">
        {fields.map(([key, label]) => (
          <div className="field" key={key}>
            <label htmlFor={key}>{label}</label>
            <input id={key} name={key} type="number" min={0} max={1000} className="input plain" defaultValue={values[key]} required />
          </div>
        ))}
        <SubmitButton pendingText="Saving…" className="btn btn-outline">
          <LuSave aria-hidden /> Save
        </SubmitButton>
      </div>
      <FormMessage error={state.error} info={state.info} />
    </form>
  );
}
