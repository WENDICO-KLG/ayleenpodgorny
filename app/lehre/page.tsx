import Link from "next/link";
import { CtaBand, Head, NextPages, Page, PageHero } from "@/components/Blocks";
import Faq from "@/components/Faq";
import { FAQ_LEHRE } from "@/lib/faq";
import IndexRows from "@/components/fx/IndexRows";
import TextMask from "@/components/fx/TextMask";
import { Mix, R } from "@/components/Type";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { IMG, SITE_URL, type ImgName } from "@/lib/site";
import "./lehre.css";

const DESC = "Ayleen Podgorny ist im 1. Lehrjahr als Mediamatikerin EFZ. Lehrbeginn 2026, Abschluss voraussichtlich 2030.";
export const metadata = pageMeta({ title: "Lehre als Mediamatikerin", description: DESC, path: "/lehre/", image: IMG.praesentation });

// Allgemeine Beschreibung des Berufs Mediamatiker/in EFZ (keine Angaben zum Lehrbetrieb)
const FIELDS = [
  { title: "Gestaltung", text: "Bild, Grafik, Video, Audio und Web gestalten." },
  { title: "Kommunikation", text: "Inhalte planen, Zielgruppen erreichen, Marketing." },
  { title: "Informatik", text: "Geräte, Software und Webtechnik einrichten und betreuen." },
  { title: "Projekte", text: "Planen, organisieren und präsentieren." },
];

const NEXT: { href: string; label: string; title: string; img: ImgName }[] = [
  { href: "/portfolio/", label: "Projekte aus der Lehre", title: "Portfolio", img: IMG.workshop },
  { href: "/model/", label: "Vor der Kamera", title: "Model", img: IMG.studioSwSitzend },
];

export default function LehrePage() {
  return (
    <Page id="lehre">
      <JsonLd data={pageJsonLd({ name: "Lehre", path: "/lehre/", description: DESC, extra: [{ "@type": "EducationalOccupationalCredential", name: "Mediamatikerin EFZ (in Ausbildung)", credentialCategory: "Berufliche Grundbildung EFZ", about: { "@id": `${SITE_URL}/#person` } }] })} />
      <PageHero index="03" kicker="Lehre · 1. Lehrjahr" title="Meine *Lehre*" lead="Ich bin Ayleen Podgorny und seit 2026 in der Lehre als Mediamatikerin EFZ, aktuell im 1. Lehrjahr. Der Abschluss ist voraussichtlich 2030." img={IMG.praesentation} alt="Ayleen Podgorny präsentiert am Rednerpult vor einer Leinwand" />

      {/* Meine Lehre */}
      <section className="panel section">
        <div className="container split split--wl split--center">
          <div>
            <R><span className="kicker">Meine Lehre</span></R>
            <R><Mix text="Fotografieren, Filmen und *Präsentieren*, jetzt als Beruf." /></R>
            <R><p className="lead" style={{ margin: "1.25rem 0 0" }}>Schon als Kind habe ich gerne fotografiert, gefilmt und präsentiert. 2026 habe ich meine Lehre als Mediamatikerin begonnen.</p></R>
            <R><p style={{ margin: "1.25rem 0 0", maxWidth: "36rem" }}>Projekte aus der Lehre stehen im Portfolio: der Workshop <Link href="/portfolio/#make-it-click">«Make it Click!»</Link>, der <Link href="/portfolio/#flyer">Workshop-Flyer</Link>, die <Link href="/portfolio/#visitenkarte">Visitenkarte mit Logo</Link> und das <Link href="/portfolio/#bingo">Kennenlern-Bingo</Link>.</p></R>
          </div>
          <R as="dl" className="sedcard" delay={0.1}>
            <div><dt>Beruf</dt><dd>Mediamatikerin EFZ, in Ausbildung</dd></div>
            <div><dt>Lehrbeginn</dt><dd>2026</dd></div>
            <div><dt>Lehrjahr</dt><dd>1. Lehrjahr</dd></div>
            <div><dt>Abschluss</dt><dd>voraussichtlich 2030</dd></div>
          </R>
        </div>
      </section>

      {/* Schaustück: Foto scheint durch das Wort */}
      <TextMask word="Mediamatik" img={IMG.praesentation} kicker="Lehrbeginn 2026 · Abschluss voraussichtlich 2030" items={FIELDS.map((f) => f.title)} />

      {/* Der Beruf */}
      <section className="section bg-cream">
        <div className="container">
          <Head kicker="Der Beruf" title="Was ist *Mediamatik?*" text="Mediamatikerin EFZ ist eine vierjährige berufliche Grundbildung in der Schweiz. Sie verbindet Gestaltung, Kommunikation, Informatik und Projektarbeit." />
          <IndexRows items={FIELDS} />
        </div>
      </section>

      <Faq id="faq-lehre" path="/lehre/" items={FAQ_LEHRE} title="Fragen zur *Mediamatik*" className="bg-ivory" />

      <NextPages items={NEXT} />

      <CtaBand title="Fragen zur *Lehre?*" text="Schreib mir, ich erzähle gerne mehr." />
    </Page>
  );
}
