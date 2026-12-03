import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { CtaBand, Facts, Head, NextPages, Page, PageHero } from "@/components/Blocks";
import { BarChart, Wave } from "@/components/Graphics";
import { IconExternal, IconPlay } from "@/components/Icons";
import Img from "@/components/Img";
import { Mix, R } from "@/components/Type";
import StoryPhone from "@/components/fx/StoryPhone";
import WordRoll from "@/components/fx/WordRoll";
import "@/components/fx/cards.css";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { IMG, SITE_URL, WENDICO, type ImgName } from "@/lib/site";
import "./portfolio.css";
import "@/components/content.css";

const DESC = "Portfolio von Ayleen Podgorny: Projekte aus der Lehre als Mediamatikerin (Workshop «Make it Click!», Flyer, Visitenkarte, Kennenlern-Bingo), Social Media als Head of Social Media bei Wendico und Podcast-Beiträge als SRF Kids Reporterin 2023–2024.";
export const metadata = pageMeta({ title: "Portfolio", description: DESC, path: "/portfolio/", image: IMG.workshop });

// Projekte aus der Lehre bei Swisscom (ids = Sprungmarken, verlinkt von /lehre/)
const PROJECTS: { id: string; kind: string; ctx: string; title: string; text: string; meta: [string, string][]; img: ImgName; alt: string; contain?: boolean; href: string }[] = [
  { id: "make-it-click", kind: "Workshop", ctx: "Swisscom", title: "Make it *Click!*", text: "Social-Media-Workshop als Abschlussarbeit. Selbst konzipiert und vor Publikum präsentiert.", meta: [["Rolle", "Konzept, Inhalt, Präsentation"], ["Publikum", "Über 20 Gäste"], ["Rahmen", "Abschlussarbeit"]], img: IMG.workshop, alt: "Ayleen präsentiert im Workshop die Vorteile von Social Media", href: "https://drive.google.com/file/d/1wwir16ZOW8KspNlhzN__94OwOy3wr2n1/view" },
  { id: "flyer", kind: "Print", ctx: "Swisscom", title: "Workshop-*Flyer*", text: "Gestaltet und verteilt, um den Workshop zu bewerben.", meta: [["Rolle", "Gestaltung, Verteilung"], ["Ergebnis", "Zusätzliche Anmeldungen"]], img: IMG.makeItClick, alt: "Flyer-Titelgrafik «Make it Click! Social-Media-Workshop»", contain: true, href: "https://drive.google.com/file/d/1SiGQpVo0RH0yDMLrPKIkStti_YodS4fX/view?usp=sharing" },
  { id: "visitenkarte", kind: "Branding", ctx: "Bewerbung", title: "Visitenkarte & *Logo*", text: "Ein Logo aus den eigenen Initialen und eine Visitenkarte mit gezeichnetem Portrait.", meta: [["Rolle", "Logo, Illustration, Layout"], ["Tools", "Adobe, Procreate"]], img: IMG.visitenkarte, alt: "Visitenkarte mit gezeichnetem Portrait und AP-Monogramm", contain: true, href: "https://drive.google.com/file/d/1EzbBPqO0Afowy5mTunRw9D-7ALRocEJy/view?usp=sharing" },
  { id: "bingo", kind: "Event", ctx: "ECO Eventmanagement", title: "Kennenlern-*Bingo*", text: "Spielkarte, die Gäste an Events ins Gespräch bringt.", meta: [["Rolle", "Konzept, Gestaltung"], ["Rahmen", "Eventmanagement-Projekt"]], img: IMG.bingo, alt: "Kennenlern-Bingo: Spielkarte mit Feldern zum Ankreuzen", contain: true, href: "https://drive.google.com/file/d/1EJDJDyxtliEsXT4ZUptgtEAcC5dFHDxW/view?usp=sharing" },
];

// Echte Umfragedaten aus dem Workshop «Make it Click!» (37 Antworten, Mehrfachnennung)
const SURVEY = [
  { label: "Unterhaltung", value: 25 },
  { label: "Kontakt halten", value: 22 },
  { label: "Information", value: 20 },
  { label: "Zeitvertreib", value: 13 },
  { label: "Kein Vorteil", value: 4 },
];

const EPISODES = [
  { kind: "Gespräch", title: "Gemeinsam gegen Mobbing", text: "Mit der Sängerin Nicky B-Fly.", href: "https://www.srf.ch/kids/srf-kids-reporter-in-in-den-pausen-war-ich-ganz-allein" },
  { kind: "Podcast", title: "Philosophie-Runde", text: "Über die grossen Fragen des Lebens.", href: "https://www.srf.ch/kids/podcast-srf-kids-reporter-in-philosophie-runde-was-sagst-du-zu-den-grossen-fragen-des-lebens" },
  { kind: "Podcast", title: "So ist es, die Periode zu haben", text: "Offen und altersgerecht erklärt.", href: "https://www.srf.ch/kids/podcast-srf-kids-reporter-in-so-ist-es-die-periode-zu-haben" },
];

const NEXT: { href: string; label: string; title: string; img: ImgName }[] = [
  { href: "/model/", label: "Vor der Kamera", title: "Model", img: IMG.studioSwSitzend },
  { href: "/lehre/", label: "Mediamatik", title: "Lehre", img: IMG.praesentation },
];

const JUMP = [
  { href: "#swisscom", label: "Lehre bei Swisscom" },
  { href: "#social-media", label: "Social Media · Wendico" },
  { href: "#srf-kids", label: "SRF Kids · 2023–2024" },
];

export default function PortfolioPage() {
  const ld = [
    ...PROJECTS.map((p) => ({ "@type": "CreativeWork", name: p.title.replace(/\*/g, ""), description: p.text, url: p.href, creator: { "@id": `${SITE_URL}/#person` } })),
    ...EPISODES.map((e) => ({ "@type": "PodcastEpisode", name: e.title, url: e.href, publisher: { "@type": "Organization", name: "SRF Kids" }, contributor: { "@id": `${SITE_URL}/#person` } })),
  ];
  return (
    <Page id="portfolio">
      <JsonLd data={pageJsonLd({ name: "Portfolio", path: "/portfolio/", description: DESC, extra: ld })} />
      <PageHero index="02" kicker="Portfolio" title="Ausgewählte *Arbeiten*" lead="Arbeiten von Ayleen Podgorny: Projekte aus der Lehre, Social Media für Wendico und Podcast-Beiträge für SRF Kids." img={IMG.workshop} alt="Ayleen Podgorny steht vor der Leinwand und hält ihren Social-Media-Workshop «Make it Click!»" />

      {/* Überblick */}
      <section className="panel section">
        <div className="container">
          <Head kicker="Überblick" title="Gestaltung, Content und *Mikrofon*." />
          <Facts items={[
            { value: "4", label: "Projekte aus der Lehre bei Swisscom" },
            { value: "20+", label: "Gäste beim Workshop" },
            { value: "3", label: "Beiträge für SRF Kids" },
          ]} />
          <nav className="pf-jump" aria-label="Bereiche im Portfolio">
            <ul className="chips">
              {JUMP.map((j) => <li key={j.href}><a className="chip" href={j.href}>{j.label}</a></li>)}
            </ul>
          </nav>
        </div>
      </section>

      {/* Schaustück: Wort-Walze der Arbeitsfelder */}
      <WordRoll kicker="Gestaltung, Content und Mikrofon" words={["Workshop", "Print", "Branding", "Events", "Social Media", "Podcasts"]} />

      {/* 1 · Projekte aus der Lehre: gestapelte Tabs (Midnight) */}
      <section id="swisscom" className="section bg-cream pf-anchor">
        <div className="container">
          <div className="sp-head">
            <R><span className="kicker">Projekte aus der Lehre bei Swisscom</span></R>
            <Mix as="h2" text="Workshop, Print, Branding und *Events*." />
            <R><p className="sp-head-text">Kontexte: Firststeps 2026 und ECO Eventmanagement. Mehr zur Ausbildung auf der Seite <Link href="/lehre/">Lehre</Link>.</p></R>
          </div>
        </div>
        <div className="container tabs">
          {PROJECTS.map((p, i) => (
            <article key={p.id} id={p.id} className="tab pf-anchor" style={{ ["--i" as string]: i }}>
              <div className="tab-head"><span>Projekt 0{i + 1} · {p.kind}</span><span>{p.ctx}</span></div>
              <div className="tab-body">
                <div>
                  <Mix as="h3" text={p.title} />
                  <p>{p.text}</p>
                  <dl className="tab-meta">{p.meta.map(([k, v]) => <div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                  <a href={p.href} className="btn-rect" target="_blank" rel="noopener noreferrer">Ansehen<span className="visually-hidden">: {p.title.replace(/\*/g, "")} (öffnet Google Drive in neuem Tab)</span> <ArrowRight /></a>
                </div>
                <div className={`tab-media${p.contain ? " contain" : ""}`}><Img name={p.img} alt={p.alt} sizes="(max-width: 849px) calc(100vw - 5rem), 34vw" /></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2 · Social Media bei Wendico */}
      <section id="social-media" className="panel section pf-anchor">
        <div className="container split split--center">
          <div>
            <R><span className="kicker">Head of Social Media · Wendico</span></R>
            <R><Mix text="Ich verantworte die Kanäle von *Wendico*." /></R>
            <R><p className="lead" style={{ margin: "1.25rem 0 1.75rem" }}>Ideen, Redaktionsplan, Foto- und Videoproduktion und Auswertung: von der ersten Idee bis zum veröffentlichten Beitrag, mit eigenem Blick durch die Kamera. Wie ich selbst vor der Kamera stehe, zeigt das <Link href="/model/">Model-Portfolio</Link>.</p></R>
            <R><a href={WENDICO} className="btn-rect" target="_blank" rel="noopener noreferrer">wendico.ch<span className="visually-hidden"> (öffnet in neuem Tab)</span> <IconExternal /></a></R>
          </div>
          <div>
            <R as="figure" className="sp-figure">
              <div className="photo pf-photo"><Img name={IMG.berge} alt="Ayleen Podgorny fotografiert ein Bergpanorama mit dem Handy" sizes="(max-width: 899px) calc(100vw - 2.5rem), 42vw" /></div>
            </R>
            <R delay={0.1}>
              <span className="kicker" style={{ margin: "1.5rem 0 1rem" }}>Formate</span>
              <ul className="chips">
                {["Reels", "Stories", "Carousels", "Fotografie", "Video", "Kampagnen"].map((c) => <li key={c} className="chip">{c}</li>)}
              </ul>
            </R>
          </div>
        </div>
      </section>

      {/* Ablauf als Story-Handy */}
      <StoryPhone />

      {/* Social-Media-Wissen aus dem Workshop: echte Umfragedaten */}
      <section className="section bg-ivory">
        <div className="container">
          <Head kicker="Aus dem Workshop «Make it Click!»" title="Warum Menschen Social Media *nutzen*" text="Für meinen Workshop habe ich eine eigene Umfrage gemacht." />
          <BarChart title="Vorteile von Social Media" sub="Umfrage aus meinem Workshop · 37 Antworten · Mehrfachnennung möglich" data={SURVEY} total={37} />
        </div>
      </section>

      {/* 3 · SRF Kids Reporterin 2023–2024 */}
      <section id="srf-kids" className="panel section pf-anchor">
        <div className="container">
          <div className="head">
            <R><span className="kicker on-air"><i aria-hidden="true" />SRF Kids Reporterin · 2023–2024</span></R>
            <R><Mix text="Zwei Jahre *Podcasts*, Interviews und Redaktion." /></R>
            <R><p className="sp-head-text">Als SRF Kids Reporterin habe ich Podcasts aufgenommen und hinter die Kulissen von SRF geschaut. Drei Beiträge sind auf srf.ch veröffentlicht.</p></R>
          </div>
          <ol className="tracks">
            {EPISODES.map((e, i) => (
              <R as="li" key={e.href} delay={i * 0.08}>
                <a className="track" href={e.href} target="_blank" rel="noopener noreferrer">
                  <span className="track-num" aria-hidden="true">0{i + 1}</span>
                  <span className="track-main">
                    <span className="kicker">{e.kind} · SRF Kids</span>
                    <h3>{e.title}</h3>
                    <p>{e.text}</p>
                  </span>
                  <Wave seed={i + 3} />
                  <span className="track-cta"><span className="play"><IconPlay /></span>Auf srf.ch anhören<span className="visually-hidden"> (öffnet in neuem Tab)</span></span>
                </a>
              </R>
            ))}
          </ol>
          <R><p className="src-note">Quelle: <cite>SRF Kids</cite>, Beiträge veröffentlicht auf <a href="https://www.srf.ch/kids" target="_blank" rel="noopener noreferrer">srf.ch/kids<span className="visually-hidden"> (öffnet in neuem Tab)</span></a>.</p></R>
        </div>
      </section>

      {/* Hinter den Kulissen: echte Fotos aus der SRF-Kids-Zeit */}
      <section className="section bg-cream">
        <div className="container">
          <Head kicker="Hinter den Kulissen" title="Im Team von *SRF Kids*" />
          <div className="sp-duo">
            <R as="figure" className="sp-figure">
              <div className="photo"><Img name={IMG.srfGruppe} alt="Die SRF Kids Reporterinnen und Reporter als Gruppe auf einer Treppe" sizes="(max-width: 759px) calc(100vw - 2.5rem), 54vw" /></div>
              <figcaption>Das Reporter-Team</figcaption>
            </R>
            <R as="figure" className="sp-figure" delay={0.1}>
              <div className="photo"><Img name={IMG.srfRunde} alt="Gesprächsrunde im SRF-Kids-Studio" sizes="(max-width: 759px) calc(100vw - 2.5rem), 44vw" /></div>
              <figcaption>Gesprächsrunde im Studio</figcaption>
            </R>
          </div>
        </div>
      </section>

      <NextPages items={NEXT} />

      <CtaBand title="Ein Projekt im *Kopf?*" text="Gestaltung, Content oder ein Auftritt: Schreib mir." />
    </Page>
  );
}
