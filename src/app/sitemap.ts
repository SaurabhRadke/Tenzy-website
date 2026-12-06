import { cloudEnabled } from "@/lib/features";
import type { MetadataRoute } from "next";

import { GUIDES, TOOLS } from "@/lib/content";
import { homePath, URL_LANGUAGES } from "@/lib/i18n/languages";
import { HOME_LANGUAGES } from "@/lib/seo";
import { site } from "@/lib/site";

// Public pages only. Google ignores priority and changefreq and trusts lastmod only when it is accurate,
// so each page carries the date its content last really changed. Update it when you edit a page.
const PAGES: { path: string; updated: string }[] = [
  { path: "", updated: "2026-12-06" },
  ...URL_LANGUAGES.map((lang) => ({ path: homePath(lang), updated: "2026-12-01" })),
  { path: "/farmhouse-rental-app", updated: "2026-12-06" },
  { path: "/faq", updated: "2026-12-06" },
  { path: "/pg-management-software", updated: "2026-12-06" },
  { path: "/guides", updated: "2026-12-06" },
  { path: "/tools", updated: "2026-11-26" },
  ...[...GUIDES, ...TOOLS].map((p) => ({ path: p.href, updated: p.updated })),
  ...(cloudEnabled ? [{ path: "/pricing", updated: "2026-11-25" }] : []),
  { path: "/about", updated: "2026-12-06" },
  { path: "/contact", updated: "2026-11-25" },
  ...(cloudEnabled ? [{ path: "/signup", updated: "2026-11-25" }] : []),
  { path: "/privacy", updated: "2026-11-25" },
  { path: "/terms", updated: "2026-11-25" },
  ...(cloudEnabled ? [{ path: "/refund-policy", updated: "2026-11-25" }] : []),
  { path: "/delete-my-data", updated: "2026-11-03" },
];

// All language home pages list each other, matching the hreflang links in their <head>.
const HOME_PATHS = new Set(["", ...URL_LANGUAGES.map(homePath)]);
const homeAlternates = {
  languages: Object.fromEntries(
    Object.entries(HOME_LANGUAGES).map(([lang, path]) => [lang, `${site.url}${path === "/" ? "" : path}`]),
  ),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: `${site.url}${p.path}`,
    lastModified: new Date(p.updated),
    ...(HOME_PATHS.has(p.path) ? { alternates: homeAlternates } : {}),
  }));
}
