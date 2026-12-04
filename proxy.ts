import { NextResponse, type NextRequest } from "next/server";

// Die Website ist öffentlich (kein Login). Dieser Proxy steuert nur noch die Indexierung:
// Nur Production darf indexiert werden (DEPLOY_CONTEXT wird beim Build eingesetzt, unbekannt = noindex).
// Zusätzlich gelten Netlify-Preview-, Branch- und Alias-Hosts (<name>--<site>.netlify.app) immer als noindex,
// auch falls dort versehentlich mit CONTEXT=production gebaut wurde.
const IS_PRODUCTION = process.env.DEPLOY_CONTEXT === "production";
const PREVIEW_HOST = /--[^.]+\.netlify\.app$/i;

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const host = (request.headers.get("host") ?? "").split(":")[0];
  if (!IS_PRODUCTION || PREVIEW_HOST.test(host)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}
