"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { SIGNATURE_PATHS, SIGNATURE_VIEWBOX } from "@/lib/signature";
import "./showpieces.css";

// Unterschrift «Ayleen Podgorny» zeichnet sich beim Scrollen: Umrisse der Schreibschrift
// (Mrs Saint Delafield, als SVG-Pfade) werden Buchstabe für Buchstabe gezogen, danach füllt
// sich die Schrift und ein Schwung unterstreicht sie. Ohne Bewegung: fertige Unterschrift.
export default function SignatureDraw({ caption }: { caption: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const letters = q(".sig-l");
      gsap.set(letters, { fillOpacity: 0, strokeOpacity: 1, drawSVG: "0%" });
      gsap.set(q(".sig-swash"), { drawSVG: "0%" });
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top 78%", end: "bottom 62%", scrub: 0.8 } });
      tl.to(letters, { drawSVG: "100%", duration: 0.5, stagger: 0.12 }, 0)
        .to(letters, { fillOpacity: 1, duration: 0.6, stagger: 0.05 }, 0.9)
        .to(letters, { strokeOpacity: 0, duration: 0.4 }, 1.6)
        .to(q(".sig-swash"), { drawSVG: "100%", duration: 0.8 }, 1.3)
        .from(q(".sig-cap"), { opacity: 0, y: 14, duration: 0.5 }, 1.6);
    });
  }, { scope: root });

  return (
    <section ref={root} className="sig dark" data-own>
      <div className="container">
        <p className="visually-hidden">Ayleen Podgorny</p>
        <svg className="sig-svg" viewBox={SIGNATURE_VIEWBOX} aria-hidden="true" focusable="false">
          {SIGNATURE_PATHS.map((d, i) => <path key={i} className="sig-l" d={d} />)}
          <path className="sig-swash" d="M 120 262 C 330 236, 610 226, 820 238 S 990 252, 1000 244" />
        </svg>
        <p className="sig-cap kicker">{caption}</p>
      </div>
    </section>
  );
}
