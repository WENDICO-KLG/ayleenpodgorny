import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const dynamic = "force-static";

// Web-App-Manifest. Icons aus dem Monogramm (tools/og-images.mjs erzeugt icon-192/512 + maskable).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Ayleen P.",
    description: SITE_DESCRIPTION,
    lang: "de-CH",
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: "#f3ebe1",
    theme_color: "#6b1424",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
