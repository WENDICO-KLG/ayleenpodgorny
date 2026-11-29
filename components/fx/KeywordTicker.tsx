"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import "./showpieces.css";

// Zwei Zeilen riesiger Kontur-Schrift laufen beim Scrollen gegeneinander (nur transform).
// Jedes zweite Wort ist kursiv und gefüllt. Rein dekorativ: die Seiten stehen in der Navigation.
export default function KeywordTicker({ words }: { words: string[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 };
      gsap.fromTo(q(".kt-row--a"), { xPercent: 0 }, { xPercent: -22, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".kt-row--b"), { xPercent: -22 }, { xPercent: 0, ease: "none", scrollTrigger: st });
    });
  }, { scope: root });

  const row = [...words, ...words, ...words];
  return (
    <section ref={root} className="kt bg-ivory" aria-hidden="true" data-own>
      {(["a", "b"] as const).map((r) => (
        <p key={r} className={`kt-row kt-row--${r}`}>
          {row.map((w, i) => (
            <span key={i} className={(i + (r === "b" ? 1 : 0)) % 2 ? "kt-fill" : "kt-line"}>{w}<i>✦</i></span>
          ))}
        </p>
      ))}
    </section>
  );
}
