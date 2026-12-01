import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The public pages are built ahead of time and only change on redeploy, so the cache is read from the
// static assets (no R2 or KV needed).
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
