// The same 14 languages as the app (rentu/src/i18n).
export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "mr", label: "मराठी" },
  { code: "bn", label: "বাংলা" },
  { code: "te", label: "తెలుగు" },
  { code: "ta", label: "தமிழ்" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "ur", label: "اردو" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "or", label: "ଓଡ଼ିଆ" },
  { code: "ml", label: "മലയാളം" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "as", label: "অসমীয়া" },
  { code: "mai", label: "मैथिली" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

const isLang = (value: string): value is Lang => LANGUAGES.some((l) => l.code === value);

/** The visitor's saved choice, else the first browser language we support ("ta-IN" → "ta"), else English. */
export function pickLanguage(saved: string | null, browser: readonly string[]): Lang {
  if (saved && isLang(saved)) return saved;
  return browser.map((tag) => tag.toLowerCase().split("-")[0]).find(isLang) ?? "en";
}

// Every language except English has its home page rendered on the server at its own URL (/hi, /ta, …), so search
// engines can index it. English stays at "/".
export type PageLang = Lang;
export type UrlLang = Exclude<Lang, "en">;

export const URL_LANGUAGES: readonly UrlLang[] = LANGUAGES.map((l) => l.code).filter((code): code is UrlLang => code !== "en");

export const isUrlLanguage = (value: string): value is UrlLang => URL_LANGUAGES.some((l) => l === value);

export const homePath = (lang: Lang): string => (lang === "en" ? "/" : `/${lang}`);

export const direction = (lang: Lang) => (lang === "ur" ? "rtl" : "ltr");

/** Points a home page link ("/" or "/#section") at the home page of the given language. */
export function localizeHref(href: string, lang: Lang): string {
  const home = homePath(lang);
  if (href === "/") return home;
  return href.startsWith("/#") && home !== "/" ? `${home}${href.slice(1)}` : href;
}
