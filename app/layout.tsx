import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./sections.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Motion from "@/components/fx/Motion";
import PageTransition from "@/components/fx/PageTransition";
import RevealObserver from "@/components/fx/RevealObserver";
import SmoothScroll from "@/components/fx/SmoothScroll";
import { OG_IMAGE, ROBOTS } from "@/lib/seo";
import { LINKEDIN, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WENDICO, absUrl, imgUrl } from "@/lib/site";

// Schriften liegen im Projekt (app/fonts, lateinische Subsets aus Google Fonts, OFL):
// kein Abruf beim Build/Dev nötig, keine Anfrage an Google beim Besuch.
const serif = localFont({ src: [{ path: "./fonts/instrument-serif-400.woff2", weight: "400", style: "normal" }, { path: "./fonts/instrument-serif-400-italic.woff2", weight: "400", style: "italic" }], variable: "--nf-serif", display: "swap", fallback: ["Times New Roman", "serif"] });
const ui = localFont({ src: "./fonts/inter-variable.woff2", weight: "100 900", variable: "--nf-ui", display: "swap", fallback: ["system-ui", "sans-serif"] });
const script = localFont({ src: "./fonts/mrs-saint-delafield-400.woff2", weight: "400", variable: "--nf-script", display: "swap", preload: false, fallback: ["cursive"] });

// Startseite + Vorgaben für alle Seiten. Unterseiten überschreiben über pageMeta() (lib/seo.tsx).
const HOME_TITLE = `${SITE_NAME} – Mediamatikerin, Social Media & Model`;
const HOME_DESC = "Ayleen Podgorny aus Zürich: Mediamatikerin in Ausbildung, Head of Social Media bei Wendico und Model für Editorial, Kampagne, Beauty und Content.";
const HOME_URL = absUrl("/");
const HOME_OG = { url: absUrl(OG_IMAGE["/"]), width: 1200, height: 630, alt: "Ayleen Podgorny, Studio-Portrait im weissen Shirt", type: "image/jpeg" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: `%s | ${SITE_NAME}` },
  description: HOME_DESC,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: HOME_URL }],
  creator: SITE_NAME,
  publisher: "Wendico",
  alternates: { canonical: HOME_URL, languages: { "de-CH": HOME_URL, "x-default": HOME_URL } },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/favicon.png", type: "image/png", sizes: "64x64" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  openGraph: { type: "profile", firstName: "Ayleen", lastName: "Podgorny", locale: "de_CH", url: HOME_URL, siteName: SITE_NAME, title: HOME_TITLE, description: HOME_DESC, images: [HOME_OG] },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: HOME_DESC, images: [{ url: HOME_OG.url, alt: HOME_OG.alt }] },
  robots: ROBOTS,
  formatDetection: { telephone: false, email: false, address: false },
  other: { "geo.region": "CH-ZH", "geo.placename": "Zürich", "geo.position": "47.3769;8.5417", ICBM: "47.3769, 8.5417" },
};

export const viewport: Viewport = { themeColor: "#6b1424", colorScheme: "light", width: "device-width", initialScale: 1 };

// Strukturierte Daten (für Suchmaschinen und KI-Antwortmaschinen)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "de-CH",
      publisher: { "@id": `${SITE_URL}/#person` },
      creator: { "@type": "Organization", name: "Wendico", url: WENDICO },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      givenName: "Ayleen",
      familyName: "Podgorny",
      url: SITE_URL,
      image: absUrl(imgUrl("bambus", 1080)),
      description: SITE_DESCRIPTION,
      jobTitle: ["Mediamatikerin in Ausbildung", "Head of Social Media", "Model"],
      address: { "@type": "PostalAddress", addressLocality: "Zürich", addressRegion: "ZH", addressCountry: "CH" },
      homeLocation: { "@type": "Place", name: "Zürich, Schweiz", geo: { "@type": "GeoCoordinates", latitude: 47.3769, longitude: 8.5417 } },
      worksFor: [
        { "@type": "Organization", name: "Wendico", url: WENDICO },
      ],
      alumniOf: [{ "@type": "Organization", name: "Filmkids" }],
      knowsAbout: ["Mediamatik", "Social Media", "Content Creation", "Fotografie", "Video", "Präsentation", "Podcast", "Modeln"],
      knowsLanguage: "de",
      sameAs: [LINKEDIN],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" className={`${serif.variable} ${ui.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('gs');setTimeout(function(){if(!window.__apReady)d.classList.remove('js','gs')},4000)" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Zum Inhalt springen</a>
        <PageTransition />
        <SmoothScroll />
        <RevealObserver />
        <Motion />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
