import Link from "next/link";
import "@/components/fx/cards.css";
import { ArrowRight } from "@/components/Arrows";
import Img from "@/components/Img";
import Marquee from "@/components/Marquee";
import { Mix, R, Serif } from "@/components/Type";
import PageHeroFx from "@/components/fx/PageHeroFx";
import type { ImgName } from "@/lib/site";

// Wrapper jeder Unterseite: Stil-Bereich für app/sections.css
export function Page({ id, children }: { id: string; children: React.ReactNode }) {
  return <div className={`sp sp--${id}`}>{children}</div>;
}

// Unterseiten-Hero: Bordeaux, grosser Serifen-Titel links, Foto im gerundeten Rahmen rechts
// (wie der Rahmen auf der Startseite). Mobile: Titel oben, Foto darunter.
export function PageHero({
  kicker, title, img, alt, lead, index, landscape = false,
}: { kicker: string; title: string; img: ImgName; alt: string; lead?: string; index?: string; landscape?: boolean }) {
  return (
    <PageHeroFx className={`ph${landscape ? " ph--landscape" : ""}`}>
      <div className="container ph-grid">
        <div className="ph-text">
          <p className="ph-kicker kicker">{index && <span className="ph-index">{index}</span>}{kicker}</p>
          <Serif as="h1" text={title} />
          {lead && <p className="ph-lead">{lead}</p>}
        </div>
        <figure className="ph-frame">
          <Img name={img} alt={alt} priority sizes={landscape ? "(max-width: 899px) calc(100vw - 2.5rem), 46vw" : "(max-width: 899px) calc(100vw - 2.5rem), 36vw"} />
        </figure>
      </div>
    </PageHeroFx>
  );
}

// Kopfzeile einer Sektion: Kicker + Titel (+ optionaler Text)
export function Head({ kicker, title, text, center = false, size }: { kicker: string; title: string; text?: string; center?: boolean; size?: "sm" | "xl" }) {
  return (
    <div className={`sp-head${center ? " sp-head--center" : ""}`}>
      <R><span className="kicker">{kicker}</span></R>
      <Mix text={title} size={size} />
      {text && <R><p className="sp-head-text">{text}</p></R>}
    </div>
  );
}

// Kontakt-Band (dunkel)
export function CtaBand({ title = "Lass uns *zusammenarbeiten*", text = "Für Shootings, Social Media und Kooperationen." }: { title?: string; text?: string }) {
  return (
    <section className="cta-band dark dark--wine">
      <Marquee text="Schreib mir ✦" ghost />
      <div className="container">
        <R>
          <Mix text={title} size="xl" />
          <p>{text}</p>
        </R>
        <R delay={0.15}><Link href="/kontakt/" className="btn btn--light">Kontakt <ArrowRight /></Link></R>
      </div>
    </section>
  );
}

// Fakten-Leiste
export function Facts({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="facts" style={{ ["--cols" as string]: items.length }}>
      {items.map((f, i) => (
        <R key={f.label} className="fact" delay={i * 0.06}>
          <dt className="visually-hidden">{f.label}</dt>
          <dd style={{ margin: 0 }}><strong>{f.value}</strong><span aria-hidden="true">{f.label}</span></dd>
        </R>
      ))}
    </dl>
  );
}

// «Weiter»: zwei grosse, leicht gekippte Fotokarten (Parallaxe über data-speed),
// beim Überfahren richten sie sich auf und das Foto zoomt.
export function NextPages({ items }: { items: { href: string; label: string; title: string; img: ImgName }[] }) {
  return (
    <section className="section--tight bg-ivory np">
      <div className="container">
        <div className="sp-head"><R><span className="kicker">Weiter</span></R><h2 className="visually-hidden">Weitere Seiten</h2></div>
        <ul className="np-grid">
          {items.map((a, i) => (
            <li key={a.href} className="np-item" data-speed={i % 2 ? "-0.06" : "0.04"}>
              <Link href={a.href} className="np-card">
                <span className="np-media" aria-hidden="true"><Img name={a.img} alt="" sizes="(max-width: 699px) calc(100vw - 2.5rem), 44vw" /></span>
                <span className="np-meta">
                  <span className="kicker">{a.label}</span>
                  <span className="np-title">{a.title}</span>
                </span>
                <span className="np-arrow" aria-hidden="true"><ArrowRight /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
