"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

import { localizeHref } from "@/lib/i18n/languages";
import { useI18n } from "@/lib/i18n/store";

/** A link that stays on a language home page (/hi, /ta, …) when it points at the home page. Elsewhere it is a normal link. */
export function HomeLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { lang, fixed } = useI18n();
  return <Link href={fixed ? localizeHref(href, lang) : href} {...props} />;
}
