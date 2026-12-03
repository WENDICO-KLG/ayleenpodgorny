import type { Metadata } from "next";
import { IS_PRODUCTION, SITE_NAME, SITE_URL, absUrl, imgUrl, type ImgName } from "@/lib/site";

// Open-Graph-Bild pro Seite (1200×630, aus echten Fotos komponiert: tools/og-images.mjs → public/og/)
export const OG_IMAGE: Record<string, string> = {
  "/": "/og/home.jpg",
  "/model/": "/og/model.jpg",
  "/portfolio/": "/og/portfolio.jpg",
  "/lehre/": "/og/lehre.jpg",
  "/kontakt/": "/og/kontakt.jpg",
};
const OG_ALT: Record<string, string> = {
  "/": "Ayleen Podgorny, Studio-Portrait im weissen Shirt",
  "/model/": "Ayleen Podgorny, Schwarz-Weiss-Studioportrait",
  "/portfolio/": "Ayleen Podgorny hält einen Social-Media-Workshop vor einer Leinwand",
  "/lehre/": "Ayleen Podgorny präsentiert am Rednerpult",
  "/kontakt/": "Ayleen Podgorny abends unter einer Strassenlaterne",
};

// Suchmaschinen-Titel/-Beschreibung, wo der Seitentext die Grenzen sprengt (Titel inkl. « | Ayleen Podgorny»
// max. 60 Zeichen, Beschreibung 120–160 Zeichen). Sonst gelten title/description aus der Seite.
const SERP: Record<string, { title?: string; description?: string }> = {
  "/portfolio/": {
    title: "Portfolio: Social Media & SRF Kids",
    description: "Portfolio von Ayleen Podgorny: Social Media als Head of Social Media bei Wendico, Podcast-Beiträge als SRF Kids Reporterin 2023–2024 und Projekte aus der Lehre.",
  },
  "/lehre/": {
    description: "Ayleen Podgorny ist im 1. Lehrjahr als Mediamatikerin EFZ: Gestaltung, Kommunikation und Informatik. Lehrbeginn 2026, Abschluss voraussichtlich 2030.",
  },
};

// Robots-Meta je nach Build-Kontext: nur Production wird indexiert (siehe IS_PRODUCTION in lib/site.ts)
export const ROBOTS: Metadata["robots"] = IS_PRODUCTION
  ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
  : { index: false, follow: false, googleBot: { index: false, follow: false } };

// Metadaten pro Seite: Titel, Beschreibung, absolutes Canonical, Sprachvarianten, Open Graph, Twitter, Robots.
// `image` (Foto der Seite) dient als Fallback, falls es für den Pfad kein eigenes OG-Bild gibt.
export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image: ImgName }): Metadata {
  const t = SERP[path]?.title ?? title;
  const d = SERP[path]?.description ?? description;
  const url = absUrl(path);
  const full = `${t} | ${SITE_NAME}`;
  const og = OG_IMAGE[path]
    ? { url: absUrl(OG_IMAGE[path]), width: 1200, height: 630, alt: OG_ALT[path] ?? full, type: "image/jpeg" }
    : { url: absUrl(imgUrl(image, 1080)), alt: full };
  return {
    title: t,
    description: d,
    alternates: { canonical: url, languages: { "de-CH": url, "x-default": url } },
    openGraph: { type: "website", locale: "de_CH", url, siteName: SITE_NAME, title: full, description: d, images: [og] },
    twitter: { card: "summary_large_image", title: full, description: d, images: [{ url: og.url, alt: og.alt }] },
    robots: ROBOTS,
  };
}

// Breadcrumb + WebPage als JSON-LD
export function pageJsonLd({ name, path, description, extra = [] }: { name: string; path: string; description: string; extra?: object[] }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}${path}#webpage`,
        url: `${SITE_URL}${path}`,
        name: `${name} | ${SITE_NAME}`,
        description,
        inLanguage: "de-CH",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
        ],
      },
      ...extra,
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export { absUrl };
