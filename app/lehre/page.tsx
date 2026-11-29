import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { CtaBand, Head, Page, PageHero } from "@/components/Blocks";
import { IconCamera, IconLayers, IconPhone, IconStage } from "@/components/Icons";
import Img from "@/components/Img";
import { Mix, R } from "@/components/Type";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { IMG, SITE_URL, type ImgName } from "@/lib/site";
import "./lehre.css";

const DESC = "Ayleen Podgorny macht seit 2026 die Lehre als Mediamatikerin bei Swisscom: Gestaltung, Kommunikation, Informatik und Projektarbeit. Mit Projekten wie dem Social-Media-Workshop «Make it Click!».";
export const metadata = pageMeta({ title: "Lehre als Mediamatikerin bei Swisscom", description: DESC, path: "/lehre/", image: IMG.praesentation });

// Platzhalter für Angaben, die noch fehlen (vor dem Livegang von Ayleen bestätigen lassen)
const Todo = ({ children }: { children: string }) => <span className="ph-todo">[Platzhalter: {children}]</span>;

// Allgemeine Beschreibung des Berufs Mediamatiker/in EFZ (keine persönlichen Angaben)
const FIELDS = [
  { title: "Gestaltung", text: "Bild, Grafik, Video, Audio und Web gestalten.", Icon: IconCamera },
  { title: "Kommunikation", text: "Inhalte planen, Zielgruppen erreichen, Marketing.", Icon: IconPhone },
  { title: "Informatik", text: "Geräte, Software und Webtechnik einrichten und betreuen.", Icon: IconLayers },
  { title: "Projekte", text: "Planen, organisieren und präsentieren.", Icon: IconStage },
];

// Was Ayleen in ihren Projekten gelernt hat (aus ihrer bisherigen Website)
const LEARNED = [
  { title: "Präsentieren", text: "Den eigenen Workshop vor über 20 Gästen gehalten, die Komfortzone verlassen." },
  { title: "Social Media", text: "Wissen über Social Media aufgebaut und weitergegeben." },
  { title: "Gestaltung", text: "Adobe-Kenntnisse vertieft und zum ersten Mal mit Procreate gezeichnet." },
  { title: "Events", text: "Im Eventmanagement-Projekt eine Spielkarte zum Kennenlernen gestaltet." },
];

const PROJECTS: { id: string; kind: string; title: string; img: ImgName; contain?: boolean }[] = [
  { id: "make-it-click", kind: "Workshop", title: "Make it Click!", img: IMG.workshop },
  { id: "flyer", kind: "Print", title: "Workshop-Flyer", img: IMG.makeItClick, contain: true },
  { id: "visitenkarte", kind: "Branding", title: "Visitenkarte & Logo", img: IMG.visitenkarte, contain: true },
  { id: "bingo", kind: "Event", title: "Kennenlern-Bingo", img: IMG.bingo, contain: true },
];

export default function LehrePage() {
  return (
    <Page id="lehre">
      <JsonLd data={pageJsonLd({ name: "Lehre", path: "/lehre/", description: DESC, extra: [{ "@type": "EducationalOccupationalCredential", name: "Mediamatikerin EFZ (in Ausbildung)", credentialCategory: "Berufliche Grundbildung EFZ", recognizedBy: { "@type": "Organization", name: "Swisscom" }, about: { "@id": `${SITE_URL}/#person` } }] })} />
      <PageHero index="04" kicker="Lehre · Swisscom · seit 2026" title="Mediamatik bei *Swisscom*" lead="Seit 2026 mache ich die Lehre als Mediamatikerin bei Swisscom: Gestaltung, Kommunikation und Technik in einem Beruf." img={IMG.praesentation} alt="Ayleen präsentiert am Rednerpult vor einer Leinwand" />

      {/* Meine Lehre */}
      <section className="panel section">
        <div className="container split split--wl split--center">
          <div>
            <R><span className="kicker">Meine Lehre</span></R>
            <R><Mix text="Fotografieren, Filmen und *Präsentieren*, jetzt als Beruf." /></R>
            <R><p className="lead" style={{ margin: "1.25rem 0 0" }}>Schon als Kind habe ich gerne fotografiert, gefilmt und präsentiert. 2026 habe ich meine Lehre als Mediamatikerin bei Swisscom begonnen.</p></R>
            <R><p style={{ marginTop: "1rem" }}><Todo>Was Ayleen im Lehrbetrieb macht, z. B. Team, Aufgaben, ein typischer Tag</Todo></p></R>
          </div>
          <R as="dl" className="sedcard" delay={0.1}>
            <div><dt>Beruf</dt><dd>Mediamatikerin EFZ, in Ausbildung</dd></div>
            <div><dt>Lehrbetrieb</dt><dd>Swisscom</dd></div>
            <div><dt>Lehrbeginn</dt><dd>2026</dd></div>
            <div><dt>Lehrjahr</dt><dd><Todo>aktuelles Lehrjahr</Todo></dd></div>
            <div><dt>Berufsfachschule</dt><dd><Todo>Name der Berufsfachschule</Todo></dd></div>
            <div><dt>Abschluss</dt><dd><Todo>voraussichtliches Abschlussjahr</Todo></dd></div>
          </R>
        </div>
      </section>

      {/* Der Beruf */}
      <section className="section bg-cream">
        <div className="container">
          <Head kicker="Der Beruf" title="Was ist *Mediamatik?*" text="Mediamatikerin EFZ ist eine vierjährige berufliche Grundbildung in der Schweiz. Sie verbindet Gestaltung, Kommunikation, Informatik und Projektarbeit. Gelernt wird im Lehrbetrieb, in der Berufsfachschule und in überbetrieblichen Kursen." />
          <ul className="flow lehre-flow">
            {FIELDS.map(({ title, text, Icon }, i) => (
              <R as="li" key={title} delay={i * 0.08}>
                <div className="flow-node"><Icon className="icon" /><span className="kicker">0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>
              </R>
            ))}
          </ul>
        </div>
      </section>

      {/* Was ich lerne */}
      <section className="section bg-ivory">
        <div className="container split split--center">
          <figure className="sp-figure">
            <div className="photo photo--45"><Img name={IMG.workshop} alt="Ayleen hält ihren Social-Media-Workshop vor der Leinwand" sizes="(max-width: 899px) calc(100vw - 2.5rem), 42vw" /></div>
            <figcaption>Workshop «Make it Click!»</figcaption>
          </figure>
          <div>
            <R><span className="kicker">Was ich lerne</span></R>
            <R><Mix text="Aus den ersten *Projekten*" /></R>
            <ul className="lehre-learn" data-stagger>
              {LEARNED.map((l) => <li key={l.title}><strong>{l.title}</strong><span>{l.text}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Projekte aus der Lehre → Portfolio */}
      <section className="section bg-cream">
        <div className="container">
          <Head kicker="Projekte aus der Lehre" title="Ansehen im *Portfolio*" text="Workshop, Print, Branding und Events: Diese Arbeiten sind während der Ausbildung bei Swisscom entstanden." />
          <div className="archive">
            {PROJECTS.map((p, i) => (
              <R key={p.id} delay={i * 0.06}>
                <Link href={`/portfolio/#${p.id}`} className="archive-card">
                  <div style={p.contain ? { background: "var(--cream)" } : undefined}><Img name={p.img} alt="" sizes="88px" style={p.contain ? { objectFit: "contain" } : undefined} /></div>
                  <div><span className="kicker">{p.kind}</span><h3>{p.title}</h3></div>
                  <ArrowRight />
                </Link>
              </R>
            ))}
          </div>
          <R><p className="lehre-ctx">Projektkontexte bei Swisscom: Firststeps 2026 und ECO Eventmanagement.</p></R>
          <R><Link href="/portfolio/" className="btn-rect mt-l">Zum ganzen Portfolio <ArrowRight /></Link></R>
        </div>
      </section>

      <CtaBand title="Fragen zur *Lehre?*" text="Schreib mir, ich erzähle gerne mehr." />
    </Page>
  );
}
