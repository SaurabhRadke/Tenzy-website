import { connection } from "next/server";

import { site } from "@/lib/site";

// iOS Universal Links (and password autofill): https://tenzy.in/app/... opens Tenzy when it is installed.
// APPLE_TEAM_ID = the 10-character Team ID from the Apple Developer account. Must be served as JSON, no redirect.
export async function GET() {
  await connection(); // read the environment per request, not at build time
  const team = process.env.APPLE_TEAM_ID ?? "";
  if (!/^[A-Z0-9]{10}$/.test(team)) return Response.json({}, { status: 404 });
  const appId = `${team}.${site.androidPackage}`; // iOS bundle id is also app.tenzy
  return Response.json(
    {
      applinks: { details: [{ appIDs: [appId], components: [{ "/": "/app/*", comment: "Links meant for the app" }] }] },
      webcredentials: { apps: [appId] },
    },
    { headers: { "Cache-Control": "public, max-age=3600" } },
  );
}
