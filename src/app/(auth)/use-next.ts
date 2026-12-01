"use client";

import { useSearchParams } from "next/navigation";

/** Where to go after signing in (?next=/account/subscribe). Checked again on the server. */
export function useNext() {
  const next = useSearchParams().get("next") ?? "/account";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/account";
}
