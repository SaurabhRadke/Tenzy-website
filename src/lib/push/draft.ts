import { LANGUAGES, type Lang } from "../i18n/languages.ts";
import type { PushText, PushTexts } from "./templates.ts";

// What the admin typed, and the checks before it goes to the database (which checks again:
// supabase/push-notifications.sql, admin_send_push).
export const TITLE_MAX = 65;
export const BODY_MAX = 240;
export const VERSION = /^\d{1,5}(\.\d{1,5}){0,3}$/;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export const OPEN_TARGETS = [
  { key: "store", label: "Tenzy on Google Play" },
  { key: "home", label: "The app’s first screen" },
  { key: "reminders", label: "Rent reminders" },
  { key: "settings", label: "Settings" },
] as const;
export type OpenTarget = (typeof OPEN_TARGETS)[number]["key"];

export type PushDraft = {
  texts: PushTexts;
  audience: "all" | "older" | "device";
  /** Only phones using this app language; "" for every language. */
  language: string;
  olderThan: string;
  device: string;
  open: string;
};

export type PushAudience = { languages?: Lang[]; older_than?: string; device?: string };
export type Push = { texts: PushTexts; audience: PushAudience; open: OpenTarget };

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const length = (value: string) => [...value].length;

function readTexts(raw: Partial<Record<string, Partial<PushText> | null>>): { texts: PushTexts } | { error: string } {
  const texts: PushTexts = {};
  for (const { code, label } of LANGUAGES) {
    const title = text(raw[code]?.title);
    const body = text(raw[code]?.body);
    if (!title && !body) continue;
    if (!title || !body) return { error: `${label}: write both the title and the message, or clear both.` };
    if (length(title) > TITLE_MAX) return { error: `${label}: keep the title within ${TITLE_MAX} letters.` };
    if (length(body) > BODY_MAX) return { error: `${label}: keep the message within ${BODY_MAX} letters.` };
    texts[code] = { title, body };
  }
  return texts.en ? { texts } : { error: "Write the English message first. Languages you leave empty get the English one." };
}

function readAudience(draft: Partial<PushDraft>): { audience: PushAudience } | { error: string } {
  if (draft.audience === "device") {
    const device = text(draft.device);
    return UUID.test(device) ? { audience: { device } } : { error: "Choose the phone for the test." };
  }
  const language = text(draft.language);
  const known = LANGUAGES.find((l) => l.code === language);
  if (language && !known) return { error: "Unknown language." };
  const languages = known ? { languages: [known.code] } : {};
  if (draft.audience === "all") return { audience: languages };
  if (draft.audience !== "older") return { error: "Choose who gets it." };
  const olderThan = text(draft.olderThan);
  if (!VERSION.test(olderThan)) return { error: "Enter the new version, like 1.0.1." };
  return { audience: { ...languages, older_than: olderThan } };
}

/** Turns the form into what the database expects, or the first problem to fix. */
export function buildPush(raw: unknown): Push | { error: string } {
  const draft = (raw && typeof raw === "object" ? raw : {}) as Partial<PushDraft>;
  const texts = readTexts(draft.texts && typeof draft.texts === "object" ? draft.texts : {});
  if ("error" in texts) return texts;
  const audience = readAudience(draft);
  if ("error" in audience) return audience;
  const open = OPEN_TARGETS.find((o) => o.key === draft.open);
  if (!open) return { error: "Choose what opens when it is tapped." };
  return { ...texts, ...audience, open: open.key };
}
