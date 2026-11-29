import { CtaBand, Head, Page, PageHero } from "@/components/Blocks";
import { IconCamera, IconLayers, IconPhone, IconStage } from "@/components/Icons";
import { Mix, R } from "@/components/Type";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { IMG, SITE_URL } from "@/lib/site";
import "./lehre.css";

const DESC = "Ayleen Podgorny ist im 1. Lehrjahr als Mediamatikerin EFZ. Lehrbeginn 2026, Abschluss voraussichtlich 2030.";
export const metadata = pageMeta({ title: "Lehre als Mediamatikerin", description: DESC, path: "/lehre/", image: IMG.praesentation });

// Allgemeine Beschreibung des Berufs Mediamatiker/in EFZ (keine Angaben zum Lehrbetrieb)
const FIELDS = [
  { title: "Gestaltung", text: "Bild, Grafik, Video, Audio und Web gestalten.", Icon: IconCamera },
  { title: "Kommunikation", text: "Inhalte planen, Zielgruppen erreichen, Marketing.", Icon: IconPhone },
  { title: "Informatik", text: "Geräte, Software und Webtechnik einrichten und betreuen.", Icon: IconLayers },
  { title: "Projekte", text: "Planen, organisieren und präsentieren.", Icon: IconStage },
];

export default function LehrePage() {
  return (
    <Page id="lehre">
      <JsonLd data={pageJsonLd({ name: "Lehre", path: "/lehre/", description: DESC, extra: [{ "@type": "EducationalOccupationalCredential", name: "Mediamatikerin EFZ (in Ausbildung)", credentialCategory: "Berufliche Grundbildung EFZ", about: { "@id": `${SITE_URL}/#person` } }] })} />
      <PageHero index="04" kicker="Lehre · 1. Lehrjahr" title="Meine *Lehre*" lead="Seit 2026 bin ich in der Lehre als Mediamatikerin, aktuell im 1. Lehrjahr. Der Abschluss ist voraussichtlich 2030." img={IMG.praesentation} alt="Ayleen präsentiert am Rednerpult vor einer Leinwand" />

      {/* Meine Lehre */}
      <section className="panel section">
        <div className="container split split--wl split--center">
          <div>
            <R><span className="kicker">Meine Lehre</span></R>
            <R><Mix text="Fotografieren, Filmen und *Präsentieren*, jetzt als Beruf." /></R>
            <R><p className="lead" style={{ margin: "1.25rem 0 0" }}>Schon als Kind habe ich gerne fotografiert, gefilmt und präsentiert. 2026 habe ich meine Lehre als Mediamatikerin begonnen.</p></R>
          </div>
          <R as="dl" className="sedcard" delay={0.1}>
            <div><dt>Beruf</dt><dd>Mediamatikerin EFZ, in Ausbildung</dd></div>
            <div><dt>Lehrbeginn</dt><dd>2026</dd></div>
            <div><dt>Lehrjahr</dt><dd>1. Lehrjahr</dd></div>
            <div><dt>Abschluss</dt><dd>voraussichtlich 2030</dd></div>
          </R>
        </div>
      </section>

      {/* Der Beruf */}
      <section className="section bg-cream">
        <div className="container">
          <Head kicker="Der Beruf" title="Was ist *Mediamatik?*" text="Mediamatikerin EFZ ist eine vierjährige berufliche Grundbildung in der Schweiz. Sie verbindet Gestaltung, Kommunikation, Informatik und Projektarbeit." />
          <ul className="flow lehre-flow">
            {FIELDS.map(({ title, text, Icon }, i) => (
              <R as="li" key={title} delay={i * 0.08}>
                <div className="flow-node"><Icon className="icon" /><span className="kicker">0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>
              </R>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Fragen zur *Lehre?*" text="Schreib mir, ich erzähle gerne mehr." />
    </Page>
  );
}
