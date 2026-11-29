import Link from "next/link";
import { Page } from "@/components/Blocks";
import { Serif } from "@/components/Type";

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
            <Link href="/kontakt/" className="btn btn--ghost">Kontakt</Link>
          </div>
        </div>
      </section>
    </Page>
  );
}
