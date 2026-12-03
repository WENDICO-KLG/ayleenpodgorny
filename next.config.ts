import type { NextConfig } from "next";

// Entfernte Seiten → neues Ziel (301, dauerhaft). Bitte synchron halten mit public/_redirects
// (Netlify wendet die Datei schon am CDN an, Next.js diese Liste im Server-Handler).
const LEGACY_REDIRECTS: [from: string, to: string][] = [
  ["/leistungssport", "/"],
  ["/eiskunstlauf", "/"],
  ["/ueber-mich", "/"],
  ["/social-media", "/portfolio/"],
  ["/srf-kids", "/portfolio/"],
  ["/filmkids", "/model/"],
];

// Netlify-Build-Kontext. Nur "production" darf indexiert werden; leer/unbekannt (lokal, Previews) = noindex.
const DEPLOY_CONTEXT = process.env.CONTEXT ?? "";
const IS_PRODUCTION = DEPLOY_CONTEXT === "production";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  // Netlify build context (production, deploy-preview, branch-deploy, dev), inlined at build time for proxy.ts.
  // lib/site.ts (IS_PRODUCTION → robots-Meta, robots.txt) liest denselben Wert.
  env: { DEPLOY_CONTEXT },
  async headers() {
    // Ausserhalb von Production: X-Robots-Tag auf ALLEN Antworten (auch Bilder, PDFs, statische Dateien),
    // zusätzlich zum Header aus proxy.ts. Production: keine Einschränkung.
    if (IS_PRODUCTION) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  async redirects() {
    // Beide Schreibweisen. Hinweis: Next.js hängt den Schrägstrich (trailingSlash, 308) vorher an, lokal also
    // /filmkids → /filmkids/ → 301 /model/. Auf Netlify greift public/_redirects schon am CDN direkt mit 301.
    return LEGACY_REDIRECTS.flatMap(([from, to]) => [
      { source: from, destination: to, statusCode: 301 as const },
      { source: `${from}/`, destination: to, statusCode: 301 as const },
      // Unterseiten entfernter Seiten (z. B. /eiskunstlauf/irgendwas/) ebenfalls umleiten
      { source: `${from}/:path+`, destination: to, statusCode: 301 as const },
    ]);
  },
};

export default nextConfig;
