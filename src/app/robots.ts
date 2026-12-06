import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

// Private pages (admin, account, sign-in) are kept out of search with a noindex tag instead of a Disallow line:
// a URL blocked here is never fetched, so its noindex would never be seen.
// Search and answer engines are welcome, so Tenzy can be found and cited in Google, Bing/Copilot, ChatGPT search,
// Perplexity, Gemini, Claude and Apple. They are named here even though "*" already allows them, so the choice is
// explicit and stays that way if the catch-all rule is ever tightened. GPTBot, ClaudeBot, Google-Extended and
// Applebot-Extended are the training-side crawlers of the same companies; allowing them lets the assistants learn
// what Tenzy is. Only the API is closed to every bot.
const SEARCH_AND_ANSWER_BOTS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "DuckDuckBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: SEARCH_AND_ANSWER_BOTS, allow: "/", disallow: ["/api/"] },
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
