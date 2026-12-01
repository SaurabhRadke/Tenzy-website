// One switch for the whole site: LAUNCH=true in the environment.
//
// While false (the default), the Android and desktop apps are "coming soon": download buttons lead to the waitlist,
// paid checkout stays closed and structured data leaves out the store link (Google would follow it to a 404).
// Public pages are static, so the value is read at build time: change it, then redeploy.
//
// The values below are server-only: read them in Server Components and pass the result to Client Components.

export function isLaunched(value: string | undefined): boolean {
  return value?.trim().toLowerCase() === "true";
}

/** The desktop installer link: only after launch, and only a valid https address. */
export function desktopUrl(launch: string | undefined, url: string | undefined): string | null {
  if (!isLaunched(launch) || !url || !URL.canParse(url.trim())) return null;
  const parsed = new URL(url.trim());
  return parsed.protocol === "https:" ? parsed.href : null;
}

export const launched = isLaunched(process.env.LAUNCH);
export const desktopDownloadUrl = desktopUrl(process.env.LAUNCH, process.env.DESKTOP_DOWNLOAD_URL);

/** Property kinds offered on the waitlist form. Must match the check in supabase/waitlist.sql. */
export const WAITLIST_KINDS = [
  { value: "pg", label: "PG / paying guest" },
  { value: "hostel", label: "Hostel" },
  { value: "flats", label: "Flats / building" },
  { value: "house", label: "House, room by room" },
  { value: "shops", label: "Shops / offices" },
  { value: "other", label: "Something else" },
] as const;

export type WaitlistKind = (typeof WAITLIST_KINDS)[number]["value"];
