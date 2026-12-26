// Facts shown across the site. Fill in the TODO values before going live.
export const site = {
  name: "Tenzy",
  // Public address of this website, used for canonical links, the sitemap and social previews.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://tenzy.in").replace(/\/$/, ""),
  tagline: "Every room. Every rupee. Beautifully in order.",
  description:
    "Tenzy is a PG, hostel and rent management app for Indian owners: rooms, tenants, rent reminders on WhatsApp and electricity bills, in 14 languages. Works offline.",
  // Must match POLICY_VERSION in the app (src/lib/telemetry/consent.ts); the app sends it with each consent.
  policyVersion: "2026-12-v3",
  policyDate: "1 December 2026",
  termsDate: "1 December 2026",
  supportEmail: "support@tenzy.in",
  billingEmail: "billing@tenzy.in",
  grievanceOfficer: "Saurabh Nagorao Radke", // required by the DPDP Act
  grievanceEmail: "grievance@tenzy.in",
  legalEntity: "Saurabh Nagorao Radke", // the person who runs Tenzy
  jurisdiction: "Nagpur, Maharashtra", // TODO: confirm with your lawyer
  // Store identifiers. They must match app.json (ios.bundleIdentifier / android.package) in the app repo.
  androidPackage: "in.tenzy.app", // on Google Play; can never change
  iosBundleId: "app.tenzy",
  appStoreId: "", // TODO: the numeric Apple ID shown in App Store Connect once the app is created
  appleProviderToken: "", // TODO: App Store Connect → App Analytics → Sources → "Generate campaign link" shows it
  // Tenzy Cloud. Must match the plans row in supabase/schema.sql and the app's 2-property limit.
  cloud: { priceRupees: 149, freePropertyLimit: 2, deviceLimit: 3, graceDays: 7 },
  // Profiles that confirm who we are (Organization sameAs). Add social profiles as they go live.
  sameAs: [] as string[],
  languages: [
    "English", "हिन्दी", "मराठी", "বাংলা", "తెలుగు", "தமிழ்", "ગુજરાતી",
    "اردو", "ಕನ್ನಡ", "ଓଡ଼ିଆ", "മലയാളം", "ਪੰਜਾਬੀ", "অসমীয়া", "मैथिली",
  ],
};

/**
 * Store links, optionally tagged with an ad campaign so installs show up per campaign in the store's own
 * reports (Play Console → Acquisition, App Store Connect → App Analytics → Sources). No SDK is needed.
 * Example: storeLinks({ source: "meta", campaign: "nagpur-pg-oct" })
 */
export function storeLinks(tag?: { source: string; medium?: string; campaign: string }) {
  const referrer = tag
    ? `&referrer=${encodeURIComponent(
        `utm_source=${tag.source}&utm_medium=${tag.medium ?? "paid"}&utm_campaign=${tag.campaign}`,
      )}`
    : "";
  return {
    play: `https://play.google.com/store/apps/details?id=${site.androidPackage}${referrer}`,
    appStore: site.appStoreId
      ? `https://apps.apple.com/app/apple-store/id${site.appStoreId}${
          tag && site.appleProviderToken
            ? `?pt=${site.appleProviderToken}&ct=${encodeURIComponent(`${tag.source}-${tag.campaign}`)}&mt=8`
            : ""
        }`
      : null,
  };
}
