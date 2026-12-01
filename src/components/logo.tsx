import Image from "next/image";

import { site } from "@/lib/site";

// Horizontal lockup viewBox is 2124.5 × 720.8 (brand/tenzy in the app repo, scripts/generate-brand-kit.mjs).
const LOCKUP_RATIO = 2124.5 / 720.8;

// The Tenzy logo. "night" is the cream version for dark surfaces, "day" the ink version for cream ones.
export function Logo({ tone = "night", height = 30, priority }: { tone?: "night" | "day"; height?: number; priority?: boolean }) {
  return (
    <Image
      src={tone === "night" ? "/brand/tenzy-logo-horizontal-dark.svg" : "/brand/tenzy-logo-horizontal-light.svg"}
      alt={site.name}
      width={Math.round(LOCKUP_RATIO * height)}
      height={height}
      priority={priority}
      className="logo"
    />
  );
}

// The round mark on its own.
export function Mark({ size = 40, tone = "night" }: { size?: number; tone?: "night" | "day" }) {
  return (
    <Image
      src={tone === "night" ? "/brand/tenzy-mark-dark.svg" : "/brand/tenzy-mark-light.svg"}
      alt=""
      width={size}
      height={size}
    />
  );
}
