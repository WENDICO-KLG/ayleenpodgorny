"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import Img from "@/components/Img";
import { gsap, MOTION_OK } from "@/lib/gsap";
import type { ImgName } from "@/lib/site";

// Zwei grosse Wörter gleiten leicht auseinander, darunter öffnet sich ein breites Bild.
// Kein Pinning mehr (ruhiger, kein Scroll-Stau); scrub nur auf transform/clip-path.
export default function SplitReveal({ left, right, img, alt, caption }: { left: string; right: string; img: ImgName; alt: string; caption?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const st = { trigger: root.current, start: "top 85%", end: "center 45%", scrub: 0.6 };
      gsap.fromTo(q(".sr2-media"), { clipPath: "inset(10% 14% 10% 14% round 1.5rem)" }, { clipPath: "inset(0% 0% 0% 0% round 1.1rem)", ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".sr2-media img"), { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".sr2-words span:first-child"), { xPercent: 18 }, { xPercent: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".sr2-words span:last-child"), { xPercent: -18 }, { xPercent: 0, ease: "none", scrollTrigger: st });
    });
  }, { scope: root });

  return (
    <section ref={root} className="sr2" data-own>
      <div className="container">
        <p className="sr2-words" aria-hidden="true"><span>{left}</span><span>{right}</span></p>
        <figure className="sr2-media"><Img name={img} alt={alt} sizes="(max-width: 1320px) calc(100vw - 2.5rem), 1280px" /></figure>
        {caption && <p className="sr2-caption kicker">{caption}</p>}
      </div>
    </section>
  );
}
