"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

import en, { type Dict, type Key } from "./dict/en";
import { direction, pickLanguage, type Lang } from "./languages";

// Pages are prerendered in English. After hydration the visitor's language is loaded and the text swaps in, so
// the server and first client render always match. Only the language in use is downloaded.
const STORAGE_KEY = "tenzy-lang";
const SERVER = { lang: "en" as Lang, dict: en as Dict, phrases: {} as Record<string, string> };

let current = SERVER;
let started = false;
const listeners = new Set<() => void>();

function savedChoice(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage blocked: fall back to the browser's language
  }
}

async function load(lang: Lang) {
  try {
    const dict: Dict = (await import(`./dict/${lang}.ts`)).default;
    // English is the source text, so it has no phrase file.
    const phrases: Record<string, string> = lang === "en" ? {} : (await import(`./phrases/${lang}.ts`)).default;
    current = { lang, dict, phrases };
    document.documentElement.lang = `${lang}-IN`;
    document.documentElement.dir = direction(lang);
    listeners.forEach((notify) => notify());
  } catch (error) {
    console.error("Could not load language", lang, error);
  }
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (!started) {
    started = true;
    const lang = pickLanguage(savedChoice(), navigator.languages);
    if (lang !== "en") void load(lang);
  }
  return () => {
    listeners.delete(notify);
  };
}

export function setLanguage(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // storage blocked: the choice lasts until the page is reloaded
  }
  void load(lang);
}

/** Set on pages that have their own language URL (/hi, /ta, …): the text is rendered on the server in that language. */
export const FixedLanguageContext = createContext<{ lang: Lang; dict: Dict; phrases: Record<string, string> } | null>(null);

// A fixed page must not load the visitor's saved or browser language over its own.
const noSubscribe = () => () => {};

export const currentLanguage = (): Lang => current.lang;

export function useI18n() {
  const fixed = useContext(FixedLanguageContext);
  const stored = useSyncExternalStore(fixed ? noSubscribe : subscribe, () => current, () => SERVER);
  const { lang, dict, phrases } = fixed ?? stored;
  const t = (key: Key, vars?: Record<string, string | number>) =>
    Object.entries(vars ?? {}).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), dict[key]);
  const tx = (english: string) => phrases[english] ?? english;
  return { lang, t, tx, fixed: !!fixed };
}
