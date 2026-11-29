"use client";

import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { useRef } from "react";
import images from "@/lib/images.json";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { BRAND } from "@/lib/site";

type Meta = { w: number; h: number; widths: number[]; alpha?: boolean };
const DATA = images as Record<string, Meta>;
const srcSet = (name: string) => DATA[name].widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");

/** Mobile-Breakpoint des Heros (Hochformat-Paar darunter, Querformat-Paar darüber). */
export const HERO_MOBILE = "(max-width: 899px)";
export const HERO_DESKTOP = "(min-width: 900px)";

// Eine Hero-Ebene: Querformat (Desktop) bzw. Hochformat (Mobile) über <picture>.
// Hintergrund und Freisteller haben identische Pixelmasse → deckungsgleich mit gleichem object-fit/-position.
function Layer({ kind, alt }: { kind: "bg" | "cut"; alt: string }) {
  const wide = `hero-wide-${kind}`;
  const tall = `hero-tall-${kind}`;
  const meta = DATA[wide];
  return (
    <picture>
      <source media={HERO_MOBILE} type="image/webp" srcSet={srcSet(tall)} sizes="100vw" />
      <source type="image/webp" srcSet={srcSet(wide)} sizes="100vw" />
      <img
        src={`/img/${wide}.${kind === "cut" ? "png" : "jpg"}`}
        alt={alt}
        width={meta.w}
        height={meta.h}
        loading="eager"
        fetchPriority={kind === "bg" ? "high" : "auto"}
        decoding={kind === "bg" ? "sync" : "async"}
      />
    </picture>
  );
}

const TITLE = "Ayleen.P";

// Home-Hero: gerahmtes Foto auf Weinrot. Ebenen: Foto → Riesentitel → Freisteller (Kopf vor den Buchstaben).
// Intro läuft als CSS-Animation (sofort beim ersten Paint, ohne auf JS zu warten); GSAP macht nur die Scroll-Parallaxe.
export default function HeroHome() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true } as const;
      // Motiv (Foto + Freisteller exakt gleich) wandert mit, Titel bleibt stärker zurück → Tiefe
      gsap.to(q(".hero-layer"), { yPercent: 9, ease: "none", scrollTrigger: st });
      gsap.to(q(".hero-title"), { yPercent: 55, ease: "none", scrollTrigger: st });
      gsap.to(q(".hero-copy"), { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { ...st, end: "60% top" } });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="hero-home" data-own>
      <div className="hero-frame">
        <div className="hero-layer hero-layer--bg">
          <Layer kind="bg" alt="Ayleen Podgorny im weissen Shirt vor grauem Studiohintergrund" />
        </div>

        <h1 className="hero-title">
          <span className="hero-title-text" aria-hidden="true">
            {Array.from(TITLE).map((c, i) => (
              <span key={i} className="hero-ch" style={{ "--i": i } as React.CSSProperties}>{c}</span>
            ))}
          </span>
          <span className="visually-hidden">Ayleen Podgorny – Mediamatikerin, Head of Social Media, Eiskunstläuferin und Model aus Zürich</span>
        </h1>

        <div className="hero-layer hero-layer--cut" aria-hidden="true">
          <Layer kind="cut" alt="" />
        </div>

      </div>

      <div className="hero-copy">
        <p className="hero-tagline">
          <span className="hero-line" style={{ "--i": 0 } as React.CSSProperties}><span>Entdecke den Weg,</span></span>
          <span className="hero-line" style={{ "--i": 1 } as React.CSSProperties}><span>den <em>sie</em></span></span>
          <span className="hero-line" style={{ "--i": 2 } as React.CSSProperties}><span>geht</span></span>
        </p>
        <Link href="/kontakt/" className="hero-btn">Kontakt</Link>
      </div>

      <div className="hero-badge" aria-hidden="true">
        <svg className="hero-badge-ring" viewBox="0 0 100 100">
          <defs><path id="hero-badge-circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
          <text><textPath href="#hero-badge-circle">Mediamatik · Social Media · Eis · Model · </textPath></text>
        </svg>
        <img src={BRAND.monogrammWeiss} alt="" width="45" height="48" />
      </div>
    </section>
  );
}
