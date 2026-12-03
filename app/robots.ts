import type { MetadataRoute } from "next";
import { IS_PRODUCTION, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Such- und KI-Crawler, die ausdrücklich erlaubt sind (Suche, KI-Antworten, Training).
// Die Website ist öffentlich und soll in Suchmaschinen und KI-Antworten (GEO) gefunden werden.
const CRAWLERS = [
  "Googlebot", "Bingbot", "Applebot", "Applebot-Extended", "Google-Extended",
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "PerplexityBot", "Perplexity-User", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  // Nicht-Production (Previews, Branch-/Alias-Deploys, lokal): Crawlen bleibt erlaubt, damit Suchmaschinen
  // das noindex (Meta + X-Robots-Tag) überhaupt sehen; ein Disallow würde das verhindern und die URL könnte
  // trotzdem ohne Inhalt im Index landen. Bewusst OHNE Sitemap-Verweis, damit nichts aktiv angeboten wird.
  if (!IS_PRODUCTION) return { rules: [{ userAgent: "*", allow: "/" }] };

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: CRAWLERS, allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
