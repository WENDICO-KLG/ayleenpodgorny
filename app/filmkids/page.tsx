import Link from "next/link";
import { ArrowRight } from "@/components/Arrows";
import { CtaBand, Head, Page, PageHero } from "@/components/Blocks";
import { IconCamera, IconFilm, IconMic, IconStage } from "@/components/Icons";
import Img from "@/components/Img";
import { R } from "@/components/Type";
import { JsonLd, pageJsonLd, pageMeta } from "@/lib/seo";
import { IMG, type ImgName } from "@/lib/site";

const DESC = "Mit zwölf Jahren hat Ayleen Podgorny bei Filmkids eine Schauspiel- und Filmausbildung gemacht. Daraus wurden Mikrofon (SRF Kids), Bühne (Workshop) und Kamera (Model).";
export const metadata = pageMeta({ title: "Filmkids", description: DESC, path: "/filmkids/", image: IMG.studioSwPortrait });

const FLOW = [
  { href: null, kicker: "Mit 12", title: "Filmkids", text: "Schauspiel und Film.", Icon: IconFilm },
  { href: "/srf-kids/", kicker: "2023–2024", title: "Mikrofon", text: "SRF Kids Reporterin.", Icon: IconMic },
  { href: "/portfolio/", kicker: "Swisscom", title: "Bühne", text: "Workshop vor über 20 Gästen.", Icon: IconStage },
  { href: "/model/", kicker: "Heute", title: "Kamera", text: "Model für Editorial und Kampagne.", Icon: IconCamera },
];

const FRAMES: { img: ImgName; alt: string; label: string }[] = [
  { img: IMG.studioSwPortrait, alt: "Schwarz-Weiss-Studioportrait von Ayleen", label: "Szene 01" },
  { img: IMG.srf, alt: "Ayleen schreibt im SRF-Kids-Studio", label: "Mikrofon" },
  { img: IMG.nachtSwLachend, alt: "Ayleen lacht unter einer Strassenlaterne, Schwarz-Weiss", label: "Szene 02" },
  { img: IMG.praesentation, alt: "Ayleen präsentiert am Rednerpult", label: "Bühne" },
  { img: IMG.lowkeyProfil, alt: "Ayleen im Profil, Low-Key-Licht, Schwarz-Weiss", label: "Kamera" },
  { img: IMG.lowkeyHaende, alt: "Low-Key-Portrait von Ayleen, Hände an der Wange", label: "Szene 03" },
  { img: IMG.nachtSw, alt: "Ayleen abends unter einer Strassenlaterne, Schwarz-Weiss", label: "Szene 04" },
];

export default function FilmkidsPage() {
  return (
    <Page id="filmkids">
      <JsonLd data={pageJsonLd({ name: "Filmkids", path: "/filmkids/", description: DESC })} />
      <PageHero index="Archiv" kicker="Ausbildung · mit 12" title="Film*kids*" lead="Schauspiel- und Filmausbildung: Hier habe ich gelernt, vor der Kamera präsent zu sein." img={IMG.studioSwPortrait} alt="Schwarz-Weiss-Studioportrait von Ayleen im schwarzen Top" />

      <section className="panel section">
        <div className="container">
          <Head kicker="Was daraus wurde" title="Mikrofon, Bühne und *Kamera*" text="Aus der Ausbildung bei Filmkids sind drei Wege entstanden." />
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
        <h2 id="film-title" className="visually-hidden">Filmstreifen mit Bildern von Ayleen</h2>
        <div className="film-strip" data-hscroll>
          {FRAMES.map((f, i) => (
            <figure key={f.img} className="film-frame">
              <Img name={f.img} alt={f.alt} sizes="(max-width: 899px) 11rem, 18rem" />
              <figcaption><span>{String(i + 1).padStart(2, "0")}</span>{f.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CtaBand />
    </Page>
  );
}
