import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { Page } from "@/components/Blocks";
import Img from "@/components/Img";
import { Serif } from "@/components/Type";
import MagneticBadge from "@/components/fx/MagneticBadge";
import "@/components/content.css";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { CONTACT_EMAIL, IMG, LINKEDIN, WENDICO_KONTAKT } from "@/lib/site";

const DESC = "Kontakt zu Ayleen Podgorny in Zürich für Shootings, Social Media, Workshops und Kooperationen: über LinkedIn oder geschäftlich über Wendico.";
export const metadata = pageMeta({ title: "Kontakt", description: DESC, path: "/kontakt/", image: IMG.nachtFarbig });

export default function KontaktPage() {
  const ways = [
    ...(CONTACT_EMAIL ? [{ label: "E-Mail", title: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, ext: false }] : []),
    { label: "LinkedIn", title: "Ayleen Podgorny", href: LINKEDIN, ext: true },
    { label: "Geschäftlich", title: "Anfrage über Wendico", href: WENDICO_KONTAKT, ext: true },
  ];
  return (
    <Page id="kontakt">
      <JsonLd data={pageJsonLd({ name: "Kontakt", path: "/kontakt/", description: DESC, type: "ContactPage", image: { name: IMG.nachtFarbig, alt: "Ayleen abends unter einer Strassenlaterne, in warmem Licht" } })} />
      <section className="contact dark">
        <div className="contact-text">
          <span className="kicker">Kontakt</span>
          <Serif as="h1" text="Sag *hallo*" />
          <p>Ich bin Ayleen Podgorny aus Zürich. Schreib mir für Shootings, Social Media, Workshops und Kooperationen.</p>
          <ul className="chips contact-topics dark" aria-label="Themen">
            {["Shootings", "Social Media", "Workshops", "Kooperationen"].map((t) => <li key={t} className="chip">{t}</li>)}
          </ul>
          <h2 className="visually-hidden">So erreichst du mich</h2>
          <ul className="ways">
            {ways.map((w) => (
              <li key={w.href}>
                <a href={w.href} {...(w.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className="kicker">{w.label}</span>
                  <strong>{w.title}</strong>
                  {w.ext && <span className="visually-hidden"> (öffnet in neuem Tab)</span>}
                  <ArrowRight />
                </a>
              </li>
            ))}
          </ul>
          <p className="contact-more">Mehr über mich: <Link href="/model/">Model</Link>, <Link href="/portfolio/">Portfolio</Link> und <Link href="/lehre/">Lehre als Mediamatikerin</Link>.</p>
          <span className="script contact-sign" data-sign aria-hidden="true">Ayleen</span>
        </div>
        <figure className="contact-media"><Img name={IMG.nachtFarbig} alt="Ayleen Podgorny abends unter einer Strassenlaterne in Zürich, in warmem Licht" priority sizes="(max-width: 899px) calc(100vw - 2rem), 42vw" /></figure>
      </section>

      {/* Schaustück: magnetischer Stempel mit Schriftring */}
      <MagneticBadge ring="Ayleen Podgorny · Zürich · Model · Mediamatik" href={LINKEDIN} label="Ayleen Podgorny auf LinkedIn (öffnet in neuem Tab)" caption="Zürich, Schweiz" />
    </Page>
  );
}
