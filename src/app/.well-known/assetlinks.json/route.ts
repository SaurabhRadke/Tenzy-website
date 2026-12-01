import { connection } from "next/server";

import { site } from "@/lib/site";

// Android App Links: proves tenzy.in belongs to the app, so https://tenzy.in/app/... opens Tenzy directly.
// ANDROID_CERT_SHA256 = comma-separated SHA-256 fingerprints: the one from Play Console → App signing (required),
// plus the EAS upload/internal key if those builds should verify too. Served as JSON with no redirect.
export async function GET() {
  await connection(); // read the environment per request, not at build time
  const fingerprints = (process.env.ANDROID_CERT_SHA256 ?? "")
    .split(",")
    .map((f) => f.trim().toUpperCase())
    .filter((f) => /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(f));
  if (fingerprints.length === 0) return Response.json([], { status: 404 });
  return Response.json(
    [
      {
        relation: ["delegate_permission/common.handle_all_urls"],
        target: { namespace: "android_app", package_name: site.androidPackage, sha256_cert_fingerprints: fingerprints },
      },
    ],
    { headers: { "Cache-Control": "public, max-age=3600" } },
  );
}
