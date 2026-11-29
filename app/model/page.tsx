import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { CtaBand, PageHero } from "@/components/Blocks";
import Img from "@/components/Img";
import { Mix, R } from "@/components/Type";
import ModelGallery from "@/components/fx/ModelGallery";
import SplitReveal from "@/components/fx/SplitReveal";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { IMG, type ImgName } from "@/lib/site";

const DESC = "Ayleen Podgorny, Model aus Zürich: Editorial-, Kampagnen-, Beauty- und Content-Shootings. Ausdruck aus der Filmkids-Ausbildung, Haltung aus dem Leistungssport.";
export const metadata = pageMeta({ title: "Model aus Zürich", description: DESC, path: "/model/", image: IMG.studioSwSitzend });

const GALLERY: { img: ImgName; alt: string; caption: string }[] = [
  { img: IMG.studioRoteLippen, alt: "Studio-Portrait mit roten Lippen", caption: "Editorial" },
  { img: IMG.nachtSwLachend, alt: "Lachend unter einer Strassenlaterne", caption: "Street" },
  { img: IMG.studioSwHaende, alt: "Schwarz-weisses Portrait, Hände am Kinn", caption: "Beauty" },
  { img: IMG.bambus, alt: "Lachend vor Bambus", caption: "Natural" },
  { img: IMG.studioKniend, alt: "Kniend im Studio", caption: "Kampagne" },
  { img: IMG.nachtFarbig, alt: "Abends unter einer Strassenlaterne", caption: "Street" },
  { img: IMG.studioHandKopf, alt: "Studio-Portrait, Hand im Haar", caption: "Editorial" },
  { img: IMG.berge, alt: "Fotografiert ein Bergpanorama", caption: "Content" },
];

export default function ModelPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ name: "Model", path: "/model/", description: DESC })} />
      <PageHero kicker="Editorial · Kampagne · Content" title="Vor der *Kamera*" img={IMG.studioSwSitzend} alt="Schwarz-weisses Studio-Portrait von Ayleen" />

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
          <R as="figure" className="photo photo--45" delay={0.1}><Img name={IMG.studioHocke} alt="Ayleen hockt im Studio vor grauem Hintergrund" sizes="(max-width: 900px) 100vw, 40vw" /></R>
        </div>
      </section>

      {/* Zwei Stärken, ein Bild */}
      <SplitReveal left="Ausdruck" right="Haltung" img={IMG.studioQuer} alt="Studio-Portrait von Ayleen" caption="Ausdruck aus der Filmausbildung, Haltung vom Eis" />

      {/* Galerie: Parallax-Spalten, Klick öffnet gross */}
      <section className="section bg-cream">
        <div className="container">
          <div className="head">
            <R><span className="kicker">Portfolio</span></R>
            <Mix text="Ausgewählte *Bilder*" />
          </div>
          <ModelGallery shots={GALLERY} />
        </div>
      </section>

      <CtaBand title="Shooting *geplant?*" text="Schreib mir mit Datum, Ort und Idee." />
    </>
  );
}
