"use client";

import { ScrubText, SplitWords } from "@/components/motion/split";
import { useI18n } from "@/lib/i18n/store";

// Page text translated by its English sentence. A sentence without a translation stays in English.
export function Tx({ s }: { s: string }) {
  return useI18n().tx(s);
}

export function TxWords({ s }: { s: string }) {
  return <SplitWords text={useI18n().tx(s)} />;
}

export function TxScrub({ s, className }: { s: string; className?: string }) {
  return <ScrubText text={useI18n().tx(s)} className={className} />;
}
