import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { CtaBand, Facts, Head, Page, PageHero } from "@/components/Blocks";
import { IceTraces } from "@/components/Graphics";
import Img from "@/components/Img";
import { Mix, R } from "@/components/Type";
import FormationMorph from "@/components/fx/FormationMorph";
import HorizontalGallery from "@/components/fx/HorizontalGallery";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { IMG, SITE_URL, type ImgName } from "@/lib/site";
import "./eiskunstlauf.css";

const DESC = "Ayleen Podgorny läuft Synchronized Skating im Team Starlight Switzerland, dem Schweizer Nachwuchskader von Swiss Ice Skating: 4–5 Trainings pro Woche, nationale und internationale Wettkämpfe bis zur Junioren-WM.";
export const metadata = pageMeta({ title: "Eiskunstlauf", description: DESC, path: "/eiskunstlauf/", image: IMG.eisJubel });

// Selbstaussagen von der früheren Website (Über mich + Ice Skating)
const JOURNEY: { when: string; what: string; img?: ImgName; alt?: string }[] = [
  { when: "Mit 3", what: "Zum ersten Mal auf Schlittschuhen." },
  { when: "Mit 4", what: "Erstes Training beim Eislaufclub Kloten." },
  { when: "Mit 6", what: "Wechsel zum Eislaufclub Dübendorf." },
  { when: "Mit 12", what: "Einstieg ins Synchronized Skating.", img: IMG.eisVier, alt: "Vier Synchronized Skaterinnen Arm in Arm auf dem Eis" },
  { when: "Heute", what: "Team Starlight Switzerland, Schweizer Nachwuchskader von Swiss Ice Skating.", img: IMG.eisTeam, alt: "Das Team Starlight Switzerland in Kostümen auf dem Eis" },
];

const VALUES = [
  { title: "Ehrgeiz", text: "Im Training und im Wettkampf." },
  { title: "Disziplin", text: "Vier bis fünf Trainings pro Woche auf dem Eis." },
  { title: "Verantwortung", text: "Im Synchronized Skating gewinnt nur das ganze Team." },
];

// Öffentliche Teamresultate (ISU-Datensätze, siehe ayleen-podgorny-recherche.md). Keine Einzelwertungen.
const RESULTS = [
  {
    team: "Team Starlight Junior",
    items: [
      { what: "ISU Junioren-Weltmeisterschaft 2023/24", place: "9." },
      { what: "ISU Junioren-Weltmeisterschaft 2024/25", place: "9." },
      { what: "ISU Junioren-Weltmeisterschaft 2025/26", place: "10." },
      { what: "French Cup 2025", place: "2." },
    ],
  },
  {
    team: "Team Starlight Advanced Novice",
    items: [
      { what: "Santa Claus Cup, Brno 2024", place: "2." },
      { what: "French Cup, Rouen 2025", place: "2." },
      { what: "Dresden Cup 2025", place: "6." },
      { what: "Riga Amber Cup 2026", place: "2." },
    ],
  },
];

const NEXT: { href: string; label: string; title: string; img: ImgName }[] = [
  { href: "/model/", label: "Vor der Kamera", title: "Model", img: IMG.studioSwSitzend },
  { href: "/portfolio/", label: "Arbeiten", title: "Portfolio", img: IMG.workshop },
];

export default function EiskunstlaufPage() {
  return (
    <Page id="eiskunstlauf">
      <JsonLd data={pageJsonLd({ name: "Eiskunstlauf", path: "/eiskunstlauf/", description: DESC, extra: [{ "@type": "SportsTeam", name: "Team Starlight Switzerland", sport: "Synchronized Skating", member: { "@id": `${SITE_URL}/#person` } }] })} />
      <PageHero index="02" kicker="Team Starlight Switzerland" title="Auf dem *Eis*" lead="Synchronized Skating im Schweizer Nachwuchskader von Swiss Ice Skating." img={IMG.eisJubel} alt="Zwei Skaterinnen in Wettkampfkostümen jubeln mit ihren Medaillen" />

      <section className="panel section panel--traces">
        <IceTraces />
        <div className="container">
          <Head kicker="Spitzensport" title="Synchronized Skating im *Schweizer* Nachwuchskader." text="Bis zu 16 Läuferinnen bewegen sich gleichzeitig als eine Formation über das Eis. Mit Team Starlight Switzerland laufe ich an nationalen und internationalen Wettkämpfen, an Schweizer- und Weltmeisterschaften." />
          <Facts items={[
            { value: "4–5", label: "Trainings pro Woche" },
            { value: "bis 16", label: "Läuferinnen gleichzeitig auf dem Eis" },
            { value: "SM & WM", label: "Schweizer- und Weltmeisterschaften" },
          ]} />
          <div className="graphic-card graphic-card--wide">
            <div>
              <h3>Trainingswoche</h3>
              <p>Vier bis fünf Einheiten pro Woche, dazu Wettkämpfe.</p>
            </div>
            <div className="week" role="img" aria-label="4 bis 5 Trainings pro Woche">
              <span>1</span><span>2</span><span>3</span><span>4</span><span className="opt">+1</span>
            </div>
          </div>
        </div>
      </section>

      {/* Formationen als Scroll-Grafik */}
      <FormationMorph />

      {/* Zeitstrahl (früher teilweise auf «Über mich») */}
      <section className="section bg-ivory">
        <div className="container">
          <Head kicker="Mein Weg" title="Vom ersten Schritt bis zum *Kader*" />
          <ol className="journey" style={{ ["--n" as string]: JOURNEY.length }}>
            {JOURNEY.map((j, i) => (
              <R as="li" key={j.when} className="journey-step" delay={i * 0.08}>
                <p className="journey-when">{j.when}</p>
                <p className="journey-what">{j.what}</p>
                {j.img && <div className="journey-img"><Img name={j.img} alt={j.alt ?? ""} sizes="(max-width: 899px) 14rem, 18vw" /></div>}
              </R>
            ))}
          </ol>
        </div>
      </section>

      {/* Was mich das Eis lehrt */}
      <section className="section bg-cream">
        <div className="container">
          <Head kicker="Was das Eis mich lehrt" title="Ehrgeiz, Disziplin und *Verantwortung*" />
          <ul className="values" data-stagger>
            {VALUES.map((v) => (
              <li key={v.title}><h3>{v.title}</h3><p>{v.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Teamresultate */}
      <section className="section bg-ivory">
        <div className="container">
          <Head kicker="Mit dem Team" title="Internationale *Wettkämpfe*" text="Eine Auswahl der Platzierungen meiner Teams. Im Synchronized Skating gewinnt das ganze Team: Das sind Teamresultate, keine Einzelwertungen." />
          <div className="results">
            {RESULTS.map((r, i) => (
              <R key={r.team} className="results-card" delay={i * 0.08}>
                <h3>{r.team}</h3>
                <ul className="results-list">
                  {r.items.map((it) => (
                    <li key={it.what}><span>{it.what}</span><strong><span className="visually-hidden">Platz </span>{it.place}</strong></li>
                  ))}
                </ul>
              </R>
            ))}
          </div>
          <p className="results-note">Quelle: Resultate der International Skating Union (ISU). Verein: Eissportclub Zürich-Oerlikon (ESCZ).</p>
        </div>
      </section>

      <HorizontalGallery
        kicker="Eindrücke"
        title={<Mix text="Training und *Wettkampf*" />}
        items={[
          { img: IMG.eisBewegung, alt: "Synchronized Skaterinnen gleiten in Formation über das Eis", caption: "Kür" },
          { img: IMG.eisTeam, alt: "Das Team Starlight Switzerland in Kostümen auf dem Eis", caption: "Team" },
          { img: IMG.eisVier, alt: "Vier Skaterinnen Arm in Arm im Training", caption: "Training" },
          { img: IMG.eisBande, alt: "Das Team in Kostümen jubelt gemeinsam hinter der Bande", caption: "Team" },
          { img: IMG.eisMedaillen, alt: "Hände halten Goldmedaillen", caption: "Medaillen" },
          { img: IMG.eisPokal, alt: "Hände halten einen goldenen Pokal", caption: "Pokal" },
          { img: IMG.eisReise, alt: "Das Team auf Wettkampfreise in einer Kathedrale", caption: "Unterwegs" },
        ]}
      />

      <section className="ghost ghost--photo">
        <div className="ghost-bg"><Img name={IMG.eisFormation} alt="" sizes="100vw" /></div>
        <div className="container">
          <span className="kicker">Warum ich laufe</span>
          <div data-words><Mix text="Auf dem Eis finde ich Abstand vom *Alltag.*" size="xl" /></div>
          <p style={{ marginTop: "1.5rem", maxWidth: "36rem" }}>Und nach einer gelungenen Performance: pure Freude.</p>
        </div>
      </section>

      {/* Weiter */}
      <section className="section--tight bg-ivory">
        <div className="container">
          <div className="sp-head"><R><span className="kicker">Weiter</span></R><h2 className="visually-hidden">Weitere Seiten</h2></div>
          <div className="archive">
            {NEXT.map((a, i) => (
              <R key={a.href} delay={i * 0.08}>
                <Link href={a.href} className="archive-card">
                  <div><Img name={a.img} alt="" sizes="88px" /></div>
                  <div><span className="kicker">{a.label}</span><h3>{a.title}</h3></div>
                  <ArrowRight />
                </Link>
              </R>
            ))}
          </div>
        </div>
      </section>

      <CtaBand text="Für Medien, Kooperationen und Shootings." />
    </Page>
  );
}
