"use client";

// Preload für das LCP-Bild einer Seite. Bewusst eine Client-Komponente: Server-Komponenten schicken
// <link rel=preload> bzw. ReactDOM.preload() als Hint im RSC-Payload mit – Next.js lädt diesen Payload
// beim Link-Prefetch, dadurch holte jede Seite die Hero-Bilder ALLER verlinkten Seiten mit
// fetchpriority=high. Als Client-Komponente steht der Preload nur im SSR-HTML der eigenen Seite (<head>).
export default function HeroPreload({ href, srcSet, sizes }: { href: string; srcSet: string; sizes: string }) {
  return <link rel="preload" as="image" type="image/webp" href={href} imageSrcSet={srcSet} imageSizes={sizes} fetchPriority="high" />;
}
