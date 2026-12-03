import type { Metadata } from "next";
import { pageGraph, type PageGraphInput } from "@/lib/schema";
import { SITE_NAME, absUrl, imgUrl, type ImgName } from "@/lib/site";

// Metadaten pro Seite: Titel, Beschreibung, Canonical, Open-Graph-Bild
export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image: ImgName }): Metadata {
  const img = imgUrl(image, 1080);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "de_CH", siteName: SITE_NAME, url: path, title: `${title} | ${SITE_NAME}`, description, images: [{ url: img, alt: `${title} – ${SITE_NAME}` }] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [img] },
  };
}

// WebPage (+ Breadcrumb, Hauptbild, Zusatzknoten) als JSON-LD – Bausteine in lib/schema.ts
export function pageJsonLd(input: PageGraphInput) {
  return pageGraph(input);
}

// JSON-LD-Script; "<" wird maskiert, damit kein Text das Script-Tag schliessen kann
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export { absUrl };
