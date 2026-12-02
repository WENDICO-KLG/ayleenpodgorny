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

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  // Netlify build context (production, deploy-preview, branch-deploy, dev), inlined at build time for proxy.ts.
  env: { DEPLOY_CONTEXT: process.env.CONTEXT ?? "" },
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
