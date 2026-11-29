"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import Img from "@/components/Img";
import { rich } from "@/components/Type";
import { gsap, MOTION_OK } from "@/lib/gsap";
import type { ImgName } from "@/lib/site";
import "./showpieces.css";

// Randloses Foto mit langsamem Ken-Burns-Zoom (CSS) und Scroll-Parallaxe (GSAP), darüber eine Zeile.
export default function KenBurns({ img, alt, kicker, line }: { img: ImgName; alt: string; kicker: string; line: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      gsap.fromTo(q(".kb-media img"), { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(q(".kb-text > *"), { opacity: 0, y: 28, stagger: 0.12, duration: 1.1, scrollTrigger: { trigger: root.current, start: "top 55%" } });
    });
  }, { scope: root });

  return (
    <section ref={root} className="kb dark" data-own>
      <div className="kb-media"><Img name={img} alt={alt} sizes="100vw" /></div>
      <div className="container kb-text">
        <span className="kicker">{kicker}</span>
        <p className="kb-line">{rich(line)}</p>
      </div>
    </section>
  );
}
