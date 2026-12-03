import type { MetadataRoute } from "next";
import { IMG, NAV, SITE_URL, absUrl, imgUrl, type ImgName } from "@/lib/site";

export const dynamic = "force-static";

// Letzte inhaltliche Änderung (beim Überarbeiten einer Seite anpassen). Bewusst fest statt "jetzt",
// damit lastModified nicht bei jedem Build springt.
const LAST_MODIFIED = "2026-12-03";

// Hauptfoto jeder Seite (echtes Foto, JPEG-Original) als image:image-Eintrag
const PHOTO: Record<string, ImgName> = {
  "/": IMG.studioFrontal,
  "/model/": IMG.studioSwSitzend,
  "/portfolio/": IMG.workshop,
  "/lehre/": IMG.praesentation,
  "/kontakt/": IMG.nachtFarbig,
};
const images = (path: string) => (PHOTO[path] ? [absUrl(imgUrl(PHOTO[path]))] : []);

// Genau die fünf Seiten: Start + Navigation (Model, Portfolio, Lehre, Kontakt). Nur in Production in robots.txt verlinkt.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 1, images: images("/") },
    ...NAV.map((n) => ({
      url: `${SITE_URL}${n.href}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: n.href === "/kontakt/" ? ("yearly" as const) : ("monthly" as const),
      priority: n.href === "/kontakt/" ? 0.6 : 0.8,
      images: images(n.href),
    })),
  ];
}
