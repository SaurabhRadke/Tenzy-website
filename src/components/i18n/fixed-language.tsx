"use client";

import { useEffect } from "react";

import type { Dict } from "@/lib/i18n/dict/en";
import { direction, type Lang } from "@/lib/i18n/languages";
import { currentLanguage, FixedLanguageContext } from "@/lib/i18n/store";

type Props = { lang: Lang; dict: Dict; phrases: Record<string, string>; children: React.ReactNode };

export function FixedLanguage({ lang, dict, phrases, children }: Props) {
  // The root layout's <html lang> is English, so the wrapper carries the language for the server render and
  // the document element follows once the page is running.
  useEffect(() => {
    document.documentElement.lang = `${lang}-IN`;
    document.documentElement.dir = direction(lang);
    return () => {
      document.documentElement.lang = `${currentLanguage()}-IN`;
      document.documentElement.dir = direction(currentLanguage());
    };
  }, [lang]);

  return (
    <FixedLanguageContext value={{ lang, dict, phrases }}>
      <div lang={`${lang}-IN`} dir={direction(lang)}>
        {children}
      </div>
    </FixedLanguageContext>
  );
}
