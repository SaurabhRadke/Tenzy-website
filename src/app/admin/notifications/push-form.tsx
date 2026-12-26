"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { LuArrowLeft, LuLoaderCircle, LuSend } from "react-icons/lu";

import { FormMessage } from "@/components/form-parts";
import { direction, LANGUAGES, type Lang } from "@/lib/i18n/languages";
import { BODY_MAX, OPEN_TARGETS, TITLE_MAX, VERSION, type PushDraft } from "@/lib/push/draft";
import { updateTexts, type PushText } from "@/lib/push/templates";

import { checkPush, sendPush } from "./actions";

export type PushDevice = { id: string; label: string };

const EMPTY: PushText = { title: "", body: "" };
const phones = (n: number) => `${n.toLocaleString("en-IN")} ${n === 1 ? "phone" : "phones"}`;

export function PushForm({ devices }: { devices: PushDevice[] }) {
  const router = useRouter();
  const [draft, setDraft] = useState<PushDraft>({
    texts: {},
    audience: devices.length > 0 ? "device" : "all",
    language: "",
    olderThan: "",
    device: devices[0]?.id ?? "",
    open: "store",
  });
  const [version, setVersion] = useState("");
  const [lang, setLang] = useState<Lang>("en");
  const [reach, setReach] = useState<number | null>(null);
  // One id for each message the admin confirms, so a double press or a retry cannot send it twice.
  const [sendId, setSendId] = useState("");
  const [message, setMessage] = useState<{ error?: string; info?: string }>({});
  const [pending, start] = useTransition();

  const change = (patch: Partial<PushDraft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setReach(null);
    setMessage({});
  };
  const text = draft.texts[lang] ?? EMPTY;
  const setText = (patch: Partial<PushText>) => change({ texts: { ...draft.texts, [lang]: { ...text, ...patch } } });
  const written = LANGUAGES.filter((l) => draft.texts[l.code]?.title.trim() && draft.texts[l.code]?.body.trim()).length;

  const fillUpdate = () => {
    if (!VERSION.test(version.trim())) return setMessage({ error: "Enter the new version, like 1.0.1." });
    change({ texts: updateTexts(version.trim()), olderThan: version.trim(), open: "store" });
  };

  const review = () =>
    start(async () => {
      const result = await checkPush(draft);
      if ("error" in result) return setMessage({ error: result.error });
      setMessage({});
      setSendId(crypto.randomUUID());
      setReach(result.reach);
    });

  const send = () =>
    start(async () => {
      const result = await sendPush(sendId, draft);
      if ("error" in result) return setMessage({ error: result.error });
      setReach(null);
      setMessage({ info: `Sending to ${phones(result.sent)}. The list below shows how it went.` });
      router.refresh();
    });

  if (reach !== null) {
    const preview = draft.texts.en ?? EMPTY;
    return (
      <div className="form-stack">
        <div className="push-preview">
          <strong>{preview.title}</strong>
          <p>{preview.body}</p>
        </div>
        <p>
          This goes to <strong>{phones(reach)}</strong>
          {draft.audience === "device" ? " as a test" : ""} in {written === 1 ? "English" : `${written} languages`}. It cannot be called back.
        </p>
        <FormMessage {...message} />
        <div className="push-actions">
          <button type="button" className="btn btn-accent" onClick={send} disabled={pending} aria-busy={pending}>
            {pending ? <LuLoaderCircle className="spin" aria-hidden /> : <LuSend aria-hidden />} Send to {phones(reach)}
          </button>
          <button type="button" className="btn btn-outline" onClick={() => setReach(null)} disabled={pending}>
            <LuArrowLeft aria-hidden /> Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="form-stack"
      onSubmit={(e) => {
        e.preventDefault();
        review();
      }}
    >
      <div className="push-row">
        <div className="field">
          <label htmlFor="version">New version on Google Play?</label>
          <input id="version" className="input plain" value={version} onChange={(e) => setVersion(e.target.value)} placeholder="1.0.1" inputMode="decimal" maxLength={20} />
        </div>
        <button type="button" className="btn btn-outline" onClick={fillUpdate}>
          Fill in the update message
        </button>
      </div>

      <div className="push-row">
        <div className="field">
          <label htmlFor="lang">Message language</label>
          <select id="lang" className="input plain" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
                {draft.texts[l.code]?.title.trim() ? " ✓" : ""}
              </option>
            ))}
          </select>
        </div>
        <p className="panel-note">Each phone gets its own app language. Languages you leave empty get the English message.</p>
      </div>

      <div className="field">
        <label htmlFor="title">Title</label>
        <input id="title" className="input plain" dir={direction(lang)} lang={lang} value={text.title} onChange={(e) => setText({ title: e.target.value })} />
        <span className="hint">
          {[...text.title].length} of {TITLE_MAX}
        </span>
      </div>
      <div className="field">
        <label htmlFor="body">Message</label>
        <textarea id="body" className="input plain" dir={direction(lang)} lang={lang} rows={3} value={text.body} onChange={(e) => setText({ body: e.target.value })} />
        <span className="hint">
          {[...text.body].length} of {BODY_MAX}
        </span>
      </div>

      <div className="push-options">
        <div className="field">
          <label htmlFor="audience">Send to</label>
          <select id="audience" className="input plain" value={draft.audience} onChange={(e) => change({ audience: e.target.value as PushDraft["audience"] })}>
            <option value="device" disabled={devices.length === 0}>
              One phone (test)
            </option>
            <option value="older">Phones on an older version</option>
            <option value="all">Every phone</option>
          </select>
        </div>
        {draft.audience === "device" && (
          <div className="field">
            <label htmlFor="device">Phone</label>
            <select id="device" className="input plain" value={draft.device} onChange={(e) => change({ device: e.target.value })}>
              {devices.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>
        )}
        {draft.audience === "older" && (
          <div className="field">
            <label htmlFor="older">Older than version</label>
            <input id="older" className="input plain" value={draft.olderThan} onChange={(e) => change({ olderThan: e.target.value })} placeholder="1.0.1" inputMode="decimal" maxLength={20} />
          </div>
        )}
        {draft.audience !== "device" && (
          <div className="field">
            <label htmlFor="only">App language</label>
            <select id="only" className="input plain" value={draft.language} onChange={(e) => change({ language: e.target.value })}>
              <option value="">Every language</option>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  Only {l.label}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="field">
          <label htmlFor="open">Tapping it opens</label>
          <select id="open" className="input plain" value={draft.open} onChange={(e) => change({ open: e.target.value })}>
            {OPEN_TARGETS.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <FormMessage {...message} />
      <div className="push-actions">
        <button type="submit" className="btn btn-primary" disabled={pending} aria-busy={pending}>
          {pending && <LuLoaderCircle className="spin" aria-hidden />} Review
        </button>
      </div>
    </form>
  );
}
