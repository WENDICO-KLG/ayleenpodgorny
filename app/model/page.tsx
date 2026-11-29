import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { CtaBand, Head, Page, PageHero } from "@/components/Blocks";
import { IconCamera, IconFilm, IconMic, IconStage } from "@/components/Icons";
import Img from "@/components/Img";
import { Mix, R } from "@/components/Type";
import ModelGallery from "@/components/fx/ModelGallery";
import SplitReveal from "@/components/fx/SplitReveal";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { IMG, type ImgName } from "@/lib/site";

const DESC = "Ayleen Podgorny, Model aus Zürich: Editorial-, Kampagnen-, Beauty- und Content-Shootings. Ausdruck aus der Schauspiel- und Filmausbildung bei Filmkids, Haltung aus dem Eiskunstlauf.";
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
const FLOW = [
  { href: null, kicker: "Mit 12", title: "Filmkids", text: "Schauspiel- und Filmausbildung.", Icon: IconFilm },
  { href: "/portfolio/#srf-kids", kicker: "2023–2024", title: "Mikrofon", text: "SRF Kids Reporterin: Podcasts und Interviews.", Icon: IconMic },
  { href: "/portfolio/#make-it-click", kicker: "Swisscom", title: "Bühne", text: "Workshop vor über 20 Gästen.", Icon: IconStage },
  { href: null, kicker: "Heute", title: "Kamera", text: "Model für Editorial, Kampagne und Content.", Icon: IconCamera },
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
  { href: "/eiskunstlauf/", label: "Haltung vom Eis", title: "Eiskunstlauf", img: IMG.eisJubel },
  { href: "/portfolio/", label: "Arbeiten", title: "Portfolio", img: IMG.workshop },
];

export default function ModelPage() {
  return (
    <Page id="model">
      <JsonLd data={pageJsonLd({ name: "Model", path: "/model/", description: DESC })} />
      <PageHero index="01" kicker="Editorial · Kampagne · Content" title="Vor der *Kamera*" lead="Ausdruck aus der Filmkids-Ausbildung, Haltung aus dem Eiskunstlauf." img={IMG.studioSwSitzend} alt="Schwarz-Weiss-Studioportrait: Ayleen sitzt und lächelt in die Kamera" />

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
            <R><Link href="/kontakt/" className="btn">Shooting anfragen <ArrowRight /></Link></R>
          </div>
          <figure className="sp-figure">
            <div className="photo photo--45"><Img name={IMG.studioHocke} alt="Ayleen hockt im weissen Shirt vor grauem Studiohintergrund" sizes="(max-width: 899px) calc(100vw - 2.5rem), 38vw" /></div>
            <figcaption>Studio-Shooting, Zürich</figcaption>
          </figure>
        </div>
      </section>

      {/* Zwei Stärken, ein Bild */}
      <SplitReveal left="Ausdruck" right="Haltung" img={IMG.studioQuer} alt="Studio-Portrait im Querformat: Ayleen blickt zur Seite" caption="Ausdruck aus der Filmausbildung, Haltung vom Eis" />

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
          <ol className="flow">
            {FLOW.map(({ href, kicker, title, text, Icon }, i) => {
              const inner = (<><Icon className="icon" /><span className="kicker">{kicker}</span><h3>{title}</h3><p>{text}</p>{href && <span className="flow-more" aria-hidden="true">Mehr <ArrowRight /></span>}</>);
              return (
                <R as="li" key={title} delay={i * 0.08}>
                  {href ? <Link href={href} className="flow-node">{inner}</Link> : <div className="flow-node">{inner}</div>}
                </R>
              );
            })}
          </ol>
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

      <CtaBand title="Shooting *geplant?*" text="Schreib mir mit Datum, Ort und Idee." />
    </Page>
  );
}
