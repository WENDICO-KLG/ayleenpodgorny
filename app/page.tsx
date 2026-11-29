import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { CtaBand, Facts } from "@/components/Blocks";
import Img from "@/components/Img";
import Marquee from "@/components/Marquee";
import { Mix, R, Serif } from "@/components/Type";
import HeroHome from "@/components/fx/HeroHome";
import RoleDeck, { type Role } from "@/components/fx/RoleDeck";
import ZoomLines from "@/components/fx/ZoomLines";
import KeywordTicker from "@/components/fx/KeywordTicker";
import SignatureDraw from "@/components/fx/SignatureDraw";
import { JsonLd, pageJsonLd } from "@/lib/seo";
import images from "@/lib/images.json";
import { IMG, SITE_DESCRIPTION, type ImgName } from "@/lib/site";

const W = images as Record<string, { widths: number[] }>;
const set = (n: string) => W[n].widths.map((w) => `/img/${n}-${w}.webp ${w}w`).join(", ");

// Teaser der Unterseiten (Kartendeck). Kontakt folgt am Ende als eigenes Band.
const ROLES: Role[] = [
  { href: "/model/", title: "Model", org: "Editorial · Kampagne · Content", text: "Ausdruck aus der Filmkids-Ausbildung, Haltung aus dem Eiskunstlauf.", img: IMG.studioCreolen, alt: "Studio-Portrait von Ayleen" },
  { href: "/eiskunstlauf/", title: "Eiskunstlauf", org: "Team Starlight Switzerland", text: "Synchronized Skating im Schweizer Nachwuchskader, 4–5 Trainings pro Woche.", img: IMG.eisJubel, alt: "Skaterinnen jubeln mit Medaillen" },
  { href: "/portfolio/", title: "Portfolio", org: "Social Media · SRF Kids · Gestaltung", text: "Head of Social Media bei Wendico, Podcast-Beiträge als SRF Kids Reporterin und eigene Projekte.", img: IMG.sonnenbrille, alt: "Ayleen mit Sonnenbrille vor einer verzierten Holztür" },
  { href: "/lehre/", title: "Lehre", org: "1. Lehrjahr · Abschluss 2030", text: "Lehre als Mediamatikerin EFZ, Abschluss voraussichtlich 2030.", img: IMG.praesentation, alt: "Ayleen präsentiert am Rednerpult" },
];

// Editorial-Reihe: vier Studio-Bilder, versetzt, mit leichter Parallaxe
const EDIT: { img: ImgName; label: string; speed?: number }[] = [
  { img: IMG.studioProfil, label: "Editorial" },
  { img: IMG.studioSwSitzend, label: "Kampagne", speed: -0.05 },
  { img: IMG.studioSwHaende, label: "Beauty" },
  { img: IMG.studioHocke, label: "Studio", speed: -0.05 },
];

export default function HomePage() {

  return (
    <>
      <JsonLd data={pageJsonLd({ name: "Start", path: "/", description: SITE_DESCRIPTION })} />

      {/* Hero-Bilder früh laden (LCP): je Breakpoint nur das passende Paar; React hebt die Links in den <head> */}
      <link rel="preload" as="image" type="image/webp" media="(min-width: 900px)" imageSrcSet={set("hero-wide-bg")} imageSizes="100vw" fetchPriority="high" />
      <link rel="preload" as="image" type="image/webp" media="(min-width: 900px)" imageSrcSet={set("hero-wide-cut")} imageSizes="100vw" />
      <link rel="preload" as="image" type="image/webp" media="(max-width: 899px)" imageSrcSet={set("hero-tall-bg")} imageSizes="100vw" fetchPriority="high" />
      <link rel="preload" as="image" type="image/webp" media="(max-width: 899px)" imageSrcSet={set("hero-tall-cut")} imageSizes="100vw" />

      <HeroHome />

      {/* Intro (Tiara): Unterschrift schreibt sich, Polaroid schwebt */}
      <section className="intro section bg-ivory">
        <div className="container">
          <figure className="polaroid" data-speed="-0.12"><Img name={IMG.nachtSwLachend} alt="Ayleen lacht, Schwarz-Weiss" sizes="180px" /><figcaption>Zürich</figcaption></figure>
          <span className="script" data-sign>Hey, ich bin Ayleen</span>
          <Serif text="Mediamatik, Social Media, *Eis* und Kamera" />
          <div className="intro-grid">
            <figure className="photo photo--45 reveal-img"><Img name={IMG.nachtFarbig} alt="Ayleen abends unter einer Strassenlaterne in Zürich" sizes="(max-width: 900px) 100vw, 40vw" /></figure>
            <div>
              <div className="intro-text">
                <R><p className="mono-caps">Mit drei stand ich zum ersten Mal auf dem Eis. Mit zwölf vor der Kamera.</p></R>
                <R delay={0.1}>
                  <p>Heute bin ich im 1. Lehrjahr als Mediamatikerin und verantworte Social Media bei Wendico. Daneben trainiere ich vier- bis fünfmal pro Woche im Schweizer Nachwuchskader.</p>
                  <p style={{ marginTop: "1.5rem" }}><Link href="/lehre/" className="btn">Zur Lehre</Link></p>
                </R>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Was ich mache: Laufband + Kartendeck auf Beton (Tiara) */}
      <div className="bg-ivory" aria-hidden="true"><Marquee text="Was ich mache" /></div>
      <RoleDeck roles={ROLES} />

      {/* Statement Wort für Wort + schwebende Editorial-Collage (Midnight) */}
      <section className="statement dark section with-ghost">
        <div className="container">
          <span className="kicker">Wofür ich stehe</span>
          <div data-words><Mix text="Ich verbinde *Disziplin* vom Eis mit *Kreativität* vor und hinter der Kamera." /></div>
          <R><Link href="/model/" className="btn-rect">Model-Portfolio <ArrowRight /></Link></R>
          <div className="edit-row">
            {EDIT.map((e, i) => (
              <figure key={e.img} className="edit-item" data-speed={e.speed}>
                <div className="edit-media reveal-img" style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
                  <Img name={e.img} alt={`${e.label}-Portrait von Ayleen Podgorny`} sizes="(max-width: 900px) 46vw, 23vw" />
                </div>
                <figcaption><span>0{i + 1}</span>{e.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <Marquee text="Ayleen Podgorny" ghost />
      </section>

      {/* Bild öffnet sich, Zeilen fahren herein */}
      <ZoomLines img={IMG.eisFormation} kicker="Vier Rollen, eine Haltung" lines={["Mediamatik.", "Social Media.", "Eiskunstlauf.", "Model."]} />

      {/* Schaustück: Kontur-Laufband der vier Bereiche */}
      <KeywordTicker words={["Model", "Eiskunstlauf", "Portfolio", "Lehre"]} />

      {/* Kurz in Zahlen (aus dem früheren Kurzprofil) */}
      <div className="sp sp--home">
        <section className="section--tight dark dark--wine numbers" aria-label="In Zahlen">
          <div className="container">
            <Facts items={[
              { value: "3", label: "Jahre alt beim ersten Mal auf dem Eis" },
              { value: "12", label: "Jahre alt bei Filmkids" },
              { value: "2026", label: "Start der Lehre als Mediamatikerin" },
              { value: "4–5", label: "Trainings pro Woche" },
            ]} />
          </div>
        </section>
      </div>

      {/* Schaustück: Unterschrift zeichnet sich */}
      <SignatureDraw caption="Mediamatik, Social Media, Eis und Kamera" />

      <CtaBand text="Für Shootings, Social Media, Workshops und Kooperationen." />
    </>
  );
}
