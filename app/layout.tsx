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
import { siteGraph } from "@/lib/schema";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, imgUrl } from "@/lib/site";

// Schriften liegen im Projekt (app/fonts, lateinische Subsets aus Google Fonts, OFL):
// kein Abruf beim Build/Dev nötig, keine Anfrage an Google beim Besuch.
const serif = localFont({ src: [{ path: "./fonts/instrument-serif-400.woff2", weight: "400", style: "normal" }, { path: "./fonts/instrument-serif-400-italic.woff2", weight: "400", style: "italic" }], variable: "--nf-serif", display: "swap", fallback: ["Times New Roman", "serif"] });
const ui = localFont({ src: "./fonts/inter-variable.woff2", weight: "100 900", variable: "--nf-ui", display: "swap", fallback: ["system-ui", "sans-serif"] });
const script = localFont({ src: "./fonts/mrs-saint-delafield-400.woff2", weight: "400", variable: "--nf-script", display: "swap", preload: false, fallback: ["cursive"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} – Mediamatikerin, Social Media & Model aus Zürich`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: "Wendico",
  keywords: ["Ayleen Podgorny", "Mediamatikerin Zürich", "Head of Social Media", "Wendico", "Model Zürich", "Mediamatik Lehre", "Portfolio", "SRF Kids Reporterin"],
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png", apple: "/apple-icon.png" },
  openGraph: { type: "profile", locale: "de_CH", siteName: SITE_NAME, title: SITE_NAME, description: SITE_DESCRIPTION, images: [{ url: imgUrl("studio-quer", 1080), width: 1080, height: 720, alt: "Ayleen Podgorny" }] },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_DESCRIPTION, images: [imgUrl("studio-quer", 1080)] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  other: { "geo.region": "CH-ZH", "geo.placename": "Zürich", "geo.position": "47.3769;8.5417", ICBM: "47.3769, 8.5417", "content-language": "de-CH" },
};

export const viewport: Viewport = { themeColor: "#6b1424", width: "device-width", initialScale: 1 };

// Strukturierte Daten (Person, WebSite, Organisationen, Berufe): lib/schema.ts
const jsonLd = siteGraph;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" className={`${serif.variable} ${ui.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('gs');setTimeout(function(){if(!window.__apReady)d.classList.remove('js','gs')},4000)" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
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
