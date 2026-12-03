import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { CtaBand, Head, NextPages, Page, PageHero } from "@/components/Blocks";
import Img from "@/components/Img";
import { Mix, R } from "@/components/Type";
import ModelGallery from "@/components/fx/ModelGallery";
import PhotoAccordion, { type Stage } from "@/components/fx/PhotoAccordion";
import SplitReveal from "@/components/fx/SplitReveal";
import Spotlight from "@/components/fx/Spotlight";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { IMG, type ImgName } from "@/lib/site";

const DESC = "Ayleen Podgorny, Model aus Zürich: Editorial-, Kampagnen-, Beauty- und Content-Shootings. Ausdruck aus der Schauspiel- und Filmausbildung bei Filmkids.";
export const metadata = pageMeta({ title: "Model aus Zürich", description: DESC, path: "/model/", image: IMG.studioSwSitzend });

const GALLERY: { img: ImgName; alt: string; caption: string }[] = [
  { img: IMG.studioRoteLippen, alt: "Studio-Portrait von Ayleen mit roten Lippen", caption: "Editorial" },
  { img: IMG.nachtSwLachend, alt: "Ayleen lacht unter einer Strassenlaterne, Schwarz-Weiss", caption: "Street" },
  { img: IMG.studioSwHaende, alt: "Schwarz-Weiss-Portrait von Ayleen, die Hände am Kinn", caption: "Beauty" },
  { img: IMG.bambus, alt: "Ayleen lacht vor einer Bambuswand", caption: "Natural" },
  { img: IMG.studioKniend, alt: "Ayleen kniet im schwarzen Top im Studio", caption: "Kampagne" },
  { img: IMG.nachtFarbig, alt: "Ayleen abends unter einer Strassenlaterne, in Farbe", caption: "Street" },
  { img: IMG.studioHandKopf, alt: "Studio-Portrait von Ayleen, eine Hand auf dem Kopf", caption: "Editorial" },
  { img: IMG.studioHockerBlick, alt: "Ayleen sitzt auf einem Hocker und blickt nach oben", caption: "Kampagne" },
  { img: IMG.berge, alt: "Ayleen fotografiert ein Bergpanorama mit dem Handy", caption: "Content" },
];

// Filmkids (früher eigene Seite, leitet jetzt hierher um): Schauspiel- und Filmausbildung mit 12
const FLOW: Stage[] = [
  { href: null, kicker: "Mit 12", title: "Filmkids", text: "Schauspiel- und Filmausbildung.", img: IMG.lowkeyProfil, alt: "Ayleen im Profil, Low-Key-Licht, Schwarz-Weiss" },
  { href: "/portfolio/#srf-kids", kicker: "2023–2024", title: "Mikrofon", text: "SRF Kids Reporterin: Podcasts und Interviews.", img: IMG.srfRunde, alt: "Gesprächsrunde im SRF-Kids-Studio" },
  { href: "/portfolio/#make-it-click", kicker: "Swisscom", title: "Bühne", text: "Workshop vor über 20 Gästen.", img: IMG.workshop, alt: "Ayleen präsentiert ihren Social-Media-Workshop vor der Leinwand" },
  { href: null, kicker: "Heute", title: "Kamera", text: "Model für Editorial, Kampagne und Content.", img: IMG.studioHockerBlick, alt: "Ayleen sitzt im Studio auf einem Hocker und blickt in die Kamera" },
];

const FRAMES: { img: ImgName; alt: string; label: string }[] = [
  { img: IMG.studioSwPortrait, alt: "Schwarz-Weiss-Studioportrait von Ayleen", label: "Szene 01" },
  { img: IMG.lowkeyProfil, alt: "Ayleen im Profil, Low-Key-Licht, Schwarz-Weiss", label: "Szene 02" },
  { img: IMG.nachtSw, alt: "Ayleen abends unter einer Strassenlaterne, Schwarz-Weiss", label: "Szene 03" },
  { img: IMG.lowkeyHaende, alt: "Low-Key-Portrait von Ayleen, Hände an der Wange", label: "Szene 04" },
  { img: IMG.lowkeyLocken, alt: "Low-Key-Portrait von Ayleen mit Locken, Schwarz-Weiss", label: "Szene 05" },
  { img: IMG.lowkeySchulter, alt: "Low-Key-Portrait von Ayleen über die Schulter, Schwarz-Weiss", label: "Szene 06" },
];

const NEXT: { href: string; label: string; title: string; img: ImgName }[] = [
  { href: "/portfolio/", label: "Arbeiten", title: "Portfolio", img: IMG.workshop },
  { href: "/lehre/", label: "Mediamatik", title: "Lehre", img: IMG.praesentation },
];

export default function ModelPage() {
  return (
    <Page id="model">
      <JsonLd data={pageJsonLd({ name: "Model", path: "/model/", description: DESC, image: { name: IMG.studioSwSitzend, alt: "Schwarz-Weiss-Studioportrait: Ayleen Podgorny sitzt und lächelt in die Kamera" } })} />
      <PageHero index="01" kicker="Editorial · Kampagne · Content" title="Vor der *Kamera*" lead="Ich bin Ayleen Podgorny, Model aus Zürich. Mein Ausdruck kommt aus der Schauspiel- und Filmausbildung bei Filmkids." img={IMG.studioSwSitzend} alt="Schwarz-Weiss-Studioportrait: Ayleen Podgorny sitzt und lächelt in die Kamera" />

      <section className="panel section">
        <div className="container split split--wl split--center">
          <div>
            <R><span className="kicker">Model aus Zürich</span></R>
            <R><Mix text="Editorial, Kampagne und *Content*." /></R>
            <R as="dl" className="sedcard" style={{ margin: "2rem 0" }}>
              <div><dt>Basis</dt><dd>Zürich, Schweiz</dd></div>
              <div><dt>Bereiche</dt><dd>Editorial · Kampagne · Beauty · Content</dd></div>
              <div><dt>Hintergrund</dt><dd>Schauspiel- und Filmausbildung bei Filmkids</dd></div>
              <div><dt>Stärken</dt><dd>Ausdruck, Haltung, Ausdauer am Set</dd></div>
            </R>
            <R><p style={{ marginBottom: "1.5rem" }}>Arbeiten hinter der Kamera, von Social Media bis zu den SRF-Kids-Beiträgen, zeigt mein <Link href="/portfolio/">Portfolio</Link>.</p></R>
            <R><Link href="/kontakt/" className="btn">Shooting anfragen <ArrowRight /></Link></R>
          </div>
          <figure className="sp-figure">
            <div className="photo photo--45"><Img name={IMG.studioHocke} alt="Ayleen Podgorny hockt im weissen Shirt vor grauem Studiohintergrund" sizes="(max-width: 899px) calc(100vw - 2.5rem), 38vw" /></div>
            <figcaption>Studio-Shooting, Zürich</figcaption>
          </figure>
        </div>
      </section>

      {/* Zwei Stärken, ein Bild */}
      <SplitReveal left="Ausdruck" right="Haltung" img={IMG.studioQuer} alt="Studio-Portrait im Querformat: Ayleen blickt zur Seite" caption="Ausdruck aus der Filmausbildung, Haltung vor der Kamera" />

      {/* Schaustück: Lichtkegel über einem Studio-Foto */}
      <Spotlight img={IMG.studioSeitlich} alt="Studio-Portrait: Ayleen im weissen Shirt lacht zur Seite" kicker="Model aus Zürich" line="Editorial, Kampagne, Beauty und Content." />

      {/* Galerie: Parallax-Spalten, Klick öffnet gross */}
      <section className="section bg-cream">
        <div className="container">
          <Head kicker="Portfolio" title="Ausgewählte *Bilder*" text="Ein Klick öffnet das Bild gross, mit den Pfeiltasten geht es weiter." />
          <ModelGallery shots={GALLERY} />
        </div>
      </section>

      {/* Hintergrund: Filmkids */}
      <section className="panel section">
        <div className="container">
          <Head kicker="Hintergrund · Filmkids" title="Gelernt, vor der Kamera *präsent* zu sein" text="Fotografieren, Filmen und Präsentieren begeistern mich seit der Kindheit. Mit zwölf Jahren habe ich bei Filmkids eine Schauspiel- und Filmausbildung gemacht. Daraus sind drei Wege entstanden: Mikrofon, Bühne und Kamera." />
          <PhotoAccordion items={FLOW} />
        </div>
      </section>

      {/* Filmstreifen läuft beim Scrollen seitwärts */}
      <section className="film" aria-labelledby="film-title">
        <h2 id="film-title" className="visually-hidden">Filmstreifen: Schwarz-Weiss-Portraits von Ayleen</h2>
        <div className="film-strip" data-hscroll>
          {FRAMES.map((f, i) => (
            <figure key={f.img} className="film-frame">
              <Img name={f.img} alt={f.alt} sizes="(max-width: 899px) 11rem, 18rem" />
              <figcaption><span>{String(i + 1).padStart(2, "0")}</span>{f.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <NextPages items={NEXT} />

      <CtaBand title="Shooting *geplant?*" text="Schreib mir mit Datum, Ort und Idee." />
    </Page>
  );
}
