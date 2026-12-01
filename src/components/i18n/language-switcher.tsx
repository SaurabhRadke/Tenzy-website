"use client";

import { usePathname, useRouter } from "next/navigation";

import { homePath, isUrlLanguage, LANGUAGES, type Lang } from "@/lib/i18n/languages";
import { setLanguage, useI18n } from "@/lib/i18n/store";

export function LanguageSwitcher() {
  const { lang, t, fixed } = useI18n();
  const router = useRouter();
  const pathname = usePathname();

  // On a home page, switching also moves to that language's URL. Other pages translate in place.
  const choose = (next: Lang) => {
    setLanguage(next);
    const onHome = fixed || pathname === "/" || isUrlLanguage(pathname.slice(1));
    if (onHome && pathname !== homePath(next)) router.push(homePath(next));
  };

  return (
    <select className="lang-select" aria-label={t("language")} value={lang} onChange={(e) => choose(e.target.value as Lang)}>
      {LANGUAGES.map((l) => (
        <option key={l.code} value={l.code}>
          {l.label}
        </option>
      ))}
    </select>
  );
}
