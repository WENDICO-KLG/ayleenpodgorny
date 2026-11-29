import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { CtaBand, Head, Page, PageHero } from "@/components/Blocks";
import Img from "@/components/Img";
import { Mix, R } from "@/components/Type";
import ModelGallery from "@/components/fx/ModelGallery";
import SplitReveal from "@/components/fx/SplitReveal";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { IMG, type ImgName } from "@/lib/site";

const DESC = "Ayleen Podgorny, Model aus Zürich: Editorial-, Kampagnen-, Beauty- und Content-Shootings. Ausdruck aus der Filmkids-Ausbildung, Haltung aus dem Leistungssport.";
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

export default function ModelPage() {
  return (
    <Page id="model">
      <JsonLd data={pageJsonLd({ name: "Model", path: "/model/", description: DESC })} />
      <PageHero index="04" kicker="Editorial · Kampagne · Content" title="Vor der *Kamera*" lead="Ausdruck aus der Filmkids-Ausbildung, Haltung aus dem Leistungssport." img={IMG.studioSwSitzend} alt="Schwarz-Weiss-Studioportrait: Ayleen sitzt und lächelt in die Kamera" />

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

      <CtaBand title="Shooting *geplant?*" text="Schreib mir mit Datum, Ort und Idee." />
    </Page>
  );
}
