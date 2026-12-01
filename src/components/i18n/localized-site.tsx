import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Dict } from "@/lib/i18n/dict/en";
import asDict from "@/lib/i18n/dict/as";
import bnDict from "@/lib/i18n/dict/bn";
import guDict from "@/lib/i18n/dict/gu";
import hiDict from "@/lib/i18n/dict/hi";
import knDict from "@/lib/i18n/dict/kn";
import maiDict from "@/lib/i18n/dict/mai";
import mlDict from "@/lib/i18n/dict/ml";
import mrDict from "@/lib/i18n/dict/mr";
import orDict from "@/lib/i18n/dict/or";
import paDict from "@/lib/i18n/dict/pa";
import taDict from "@/lib/i18n/dict/ta";
import teDict from "@/lib/i18n/dict/te";
import urDict from "@/lib/i18n/dict/ur";
import type { UrlLang } from "@/lib/i18n/languages";
import asPhrases from "@/lib/i18n/phrases/as";
import bnPhrases from "@/lib/i18n/phrases/bn";
import guPhrases from "@/lib/i18n/phrases/gu";
import hiPhrases from "@/lib/i18n/phrases/hi";
import knPhrases from "@/lib/i18n/phrases/kn";
import maiPhrases from "@/lib/i18n/phrases/mai";
import mlPhrases from "@/lib/i18n/phrases/ml";
import mrPhrases from "@/lib/i18n/phrases/mr";
import orPhrases from "@/lib/i18n/phrases/or";
import paPhrases from "@/lib/i18n/phrases/pa";
import taPhrases from "@/lib/i18n/phrases/ta";
import tePhrases from "@/lib/i18n/phrases/te";
import urPhrases from "@/lib/i18n/phrases/ur";
import { launched } from "@/lib/launch";

import { FixedLanguage } from "./fixed-language";

import "@/app/(site)/motion.css";
import "@/app/(site)/home.css";

const TEXT: Record<UrlLang, { dict: Dict; phrases: Record<string, string> }> = {
  hi: { dict: hiDict, phrases: hiPhrases },
  mr: { dict: mrDict, phrases: mrPhrases },
  bn: { dict: bnDict, phrases: bnPhrases },
  te: { dict: teDict, phrases: tePhrases },
  ta: { dict: taDict, phrases: taPhrases },
  gu: { dict: guDict, phrases: guPhrases },
  ur: { dict: urDict, phrases: urPhrases },
  kn: { dict: knDict, phrases: knPhrases },
  or: { dict: orDict, phrases: orPhrases },
  ml: { dict: mlDict, phrases: mlPhrases },
  pa: { dict: paDict, phrases: paPhrases },
  as: { dict: asDict, phrases: asPhrases },
  mai: { dict: maiDict, phrases: maiPhrases },
};

// Same frame as the English site layout, with header, page and footer rendered in one language.
export function LocalizedSite({ lang, children }: { lang: UrlLang; children: React.ReactNode }) {
  return (
    <FixedLanguage lang={lang} {...TEXT[lang]}>
      <SiteHeader launched={launched} />
      <main id="main">{children}</main>
      <SiteFooter />
    </FixedLanguage>
  );
}
