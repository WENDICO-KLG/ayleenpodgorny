"use client";

import { useGSAP } from "@gsap/react";
import { useEffect, useRef } from "react";
import images from "@/lib/images.json";
import { gsap, MOTION_OK } from "@/lib/gsap";
import type { ImgName } from "@/lib/site";
import "./showpieces.css";

const W = images as Record<string, { widths: number[] }>;

// Ein riesiges Wort, durch dessen Buchstaben ein echtes Foto scheint (background-clip: text).
// Beim Scrollen wächst das Wort leicht (nur transform).
// Das Foto lädt erst kurz bevor der Bereich sichtbar wird.
export default function TextMask({ word, img, kicker, items }: { word: string; img: ImgName; kicker: string; items: string[] }) {
  const root = useRef<HTMLElement>(null);
  const ws = W[img].widths;
  const small = ws.find((w) => w >= 1000) ?? ws[ws.length - 1];
  const big = ws[ws.length - 1];
  const bg = `image-set(url(/img/${img}-${small}.webp) 1x, url(/img/${img}-${big}.webp) 2x)`;

  useEffect(() => {
    const el = root.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("is-near"); io.disconnect(); } }, { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const st = { trigger: root.current, start: "top bottom", end: "bottom 30%", scrub: 0.6 };
      gsap.fromTo(q(".tm-word"), { scale: 0.82, yPercent: 12 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: st });
      gsap.from(q(".tm-items li"), { opacity: 0, y: 16, stagger: 0.08, duration: 0.9, scrollTrigger: { trigger: q(".tm-items")[0], start: "top 90%" } });
    });
  }, { scope: root });

  return (
    <section ref={root} className="tm bg-ivory" data-own style={{ ["--tm-img" as string]: bg }}>
      <div className="container">
        <span className="kicker">{kicker}</span>
        <div className="tm-stage">
          <p className="tm-word">{word}</p>
        </div>
        <ul className="tm-items">
          {items.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
