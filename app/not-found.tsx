import Link from "next/link";
import { Page } from "@/components/Blocks";
import { Serif } from "@/components/Type";
import type { Metadata } from "next";
import { NAV } from "@/lib/site";

// HTTP 404 (Next.js setzt den Status vor dem Streaming), nie indexieren, kein Canonical auf die Startseite
export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description: "Diese Seite gibt es nicht (mehr). Weiter zur Startseite oder zu Model, Portfolio, Lehre und Kontakt von Ayleen Podgorny.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: null,
};

export default function NotFound() {
  return (
    <Page id="404">
      <section className="sp-404 section">
        <div className="container">
          <span className="kicker">Fehler 404</span>
          <Serif as="h1" text="Seite nicht *gefunden*" />
          <p>Diese Seite gibt es nicht (mehr). Vielleicht hilft einer dieser Wege weiter.</p>
          <div className="sp-404-links">
            <Link href="/" className="btn">Zur Startseite</Link>
            {NAV.map((n) => <Link key={n.href} href={n.href} className="btn btn--ghost">{n.label}</Link>)}
          </div>
        </div>
      </section>
    </Page>
  );
}
