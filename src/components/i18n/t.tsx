"use client";

import { SplitWords } from "@/components/motion/split";
import type { Key } from "@/lib/i18n/dict/en";
import { useI18n } from "@/lib/i18n/store";

type Props = { k: Key; vars?: Record<string, string | number> };

/** One translated sentence, usable from Server Components. */
export function T({ k, vars }: Props) {
  return useI18n().t(k, vars);
}

/** A translated headline line with the rising-words effect. */
export function TWords({ k, start, className }: { k: Key; start?: number; className?: string }) {
  return <SplitWords text={useI18n().t(k)} start={start} className={className} />;
}
