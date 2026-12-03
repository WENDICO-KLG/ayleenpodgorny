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
import Faq from "@/components/Faq";
import { FAQ_HOME } from "@/lib/faq";
import { JsonLd, pageJsonLd } from "@/lib/seo";
import images from "@/lib/images.json";
import { IMG, SITE_DESCRIPTION, type ImgName } from "@/lib/site";

const W = images as Record<string, { widths: number[] }>;
const set = (n: string) => W[n].widths.map((w) => `/img/${n}-${w}.webp ${w}w`).join(", ");

// Teaser der Unterseiten (Kartendeck). Kontakt folgt am Ende als eigenes Band.
const ROLES: Role[] = [
  { href: "/model/", title: "Model", org: "Editorial · Kampagne · Content", text: "Ausdruck aus der Schauspiel- und Filmausbildung bei Filmkids.", img: IMG.studioCreolen, alt: "Studio-Portrait von Ayleen Podgorny mit Creolen" },
  { href: "/portfolio/", title: "Portfolio", org: "Social Media · SRF Kids · Gestaltung", text: "Head of Social Media bei Wendico, Podcast-Beiträge als SRF Kids Reporterin und eigene Projekte.", img: IMG.sonnenbrille, alt: "Ayleen Podgorny mit Sonnenbrille vor einer verzierten Holztür" },
  { href: "/lehre/", title: "Lehre", org: "1. Lehrjahr · Abschluss 2030", text: "Lehre als Mediamatikerin EFZ, Abschluss voraussichtlich 2030.", img: IMG.praesentation, alt: "Ayleen Podgorny präsentiert am Rednerpult" },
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
      <JsonLd data={pageJsonLd({ name: "Start", path: "/", description: SITE_DESCRIPTION, type: "ProfilePage", image: { name: IMG.studioFrontal, alt: "Ayleen Podgorny im weissen Shirt vor grauem Studiohintergrund" } })} />

      {/* Hero-Bilder früh laden (LCP): je Breakpoint nur das passende Paar; React hebt die Links in den <head> */}
      <link rel="preload" as="image" type="image/webp" media="(min-width: 900px)" imageSrcSet={set("hero-wide-bg")} imageSizes="100vw" fetchPriority="high" />
      <link rel="preload" as="image" type="image/webp" media="(min-width: 900px)" imageSrcSet={set("hero-wide-cut")} imageSizes="100vw" />
      <link rel="preload" as="image" type="image/webp" media="(max-width: 899px)" imageSrcSet={set("hero-tall-bg")} imageSizes="100vw" fetchPriority="high" />
      <link rel="preload" as="image" type="image/webp" media="(max-width: 899px)" imageSrcSet={set("hero-tall-cut")} imageSizes="100vw" />

      <HeroHome />

      {/* Intro (Tiara): Unterschrift schreibt sich, Polaroid schwebt */}
      <section className="intro section bg-ivory">
        <div className="container">
          <figure className="polaroid" data-speed="-0.12"><Img name={IMG.nachtSwLachend} alt="Ayleen Podgorny lacht, Schwarz-Weiss-Foto am Abend" sizes="180px" /><figcaption>Zürich</figcaption></figure>
          <span className="script" data-sign>Hey, ich bin Ayleen</span>
          <Serif text="Mediamatik, Social Media und *Kamera*" />
          <div className="intro-grid">
            <figure className="photo photo--45 reveal-img"><Img name={IMG.nachtFarbig} alt="Ayleen Podgorny abends unter einer Strassenlaterne in Zürich" sizes="(max-width: 900px) 100vw, 40vw" /></figure>
            <div>
              <div className="intro-text">
                <R><p className="mono-caps">Mit zwölf stand ich zum ersten Mal vor der Kamera.</p></R>
                <R delay={0.1}>
                  <p>Heute bin ich im 1. Lehrjahr als Mediamatikerin und verantworte Social Media bei Wendico.</p>
                </R>
                <R delay={0.15} className="about-ayleen">
                  <span className="kicker">Kurzprofil</span>
                  <p>
                    Ayleen Podgorny lebt in Zürich und ist Head of Social Media bei Wendico. Als <Link href="/model/">Model</Link> steht sie für Editorial, Kampagne, Beauty und Content vor der Kamera.
                    Sie ist im 1. Lehrjahr als <Link href="/lehre/">Mediamatikerin EFZ</Link>, der Abschluss ist voraussichtlich 2030.
                    Mit zwölf Jahren machte sie bei Filmkids eine Schauspiel- und Filmausbildung, 2023–2024 war sie <Link href="/portfolio/#srf-kids">SRF Kids Reporterin</Link>.
                  </p>
                </R>
                <R delay={0.2}>
                  <p><Link href="/lehre/" className="btn">Zur Lehre</Link></p>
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
          <div data-words><Mix text="Ich bringe *Kreativität* vor und hinter die *Kamera*." /></div>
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
      <ZoomLines img={IMG.studioLiegend} kicker="Drei Rollen, eine Haltung" lines={["Mediamatik.", "Social Media.", "Model."]} />

      {/* Schaustück: Kontur-Laufband der vier Bereiche */}
      <KeywordTicker words={["Model", "Portfolio", "Lehre", "Kontakt"]} />

      {/* Kurz in Zahlen (aus dem früheren Kurzprofil) */}
      <div className="sp sp--home">
        <section className="section--tight dark dark--wine numbers" aria-label="In Zahlen">
          <div className="container">
            <Facts items={[
              { value: "12", label: "Jahre alt bei Filmkids" },
              { value: "2026", label: "Start der Lehre als Mediamatikerin" },
            ]} />
          </div>
        </section>
      </div>

      {/* Schaustück: Unterschrift zeichnet sich */}
      <SignatureDraw caption="Mediamatik, Social Media und Kamera" />

      <Faq id="faq-home" path="/" items={FAQ_HOME} title="Kurz *gefragt*" />

      <CtaBand text="Für Shootings, Social Media, Workshops und Kooperationen." />
    </>
  );
}
