"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import "./showpieces.css";

// Gepinnte Szene: Begriffe rollen wie eine Walze durch ein Fenster, das aktive Wort steht scharf
// in der Mitte, ein Zähler und eine Linie zeigen den Fortschritt. Ohne Bewegung: normale Liste.
export default function WordRoll({ kicker, words }: { kicker: string; words: string[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const items = q(".wr-item") as HTMLElement[];
      const num = q(".wr-num")[0] as HTMLElement;
      const n = items.length;
      let last = -1;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (s) => {
            const i = Math.min(n - 1, Math.round(s.progress * (n - 1)));
            if (i !== last) { last = i; num.textContent = String(i + 1).padStart(2, "0"); }
          },
        },
      });
      // Liste um je eine Zeile nach oben schieben; Nachbarn verblassen und kippen leicht weg
      tl.fromTo(q(".wr-list"), { y: 0 }, { y: () => -items[0].offsetHeight * (n - 1), duration: n - 1 }, 0);
      items.forEach((it, i) => {
        if (i > 0) tl.fromTo(it, { opacity: 0.16, rotateX: -38 }, { opacity: 1, rotateX: 0, duration: 1 }, i - 1);
        if (i < n - 1) tl.to(it, { opacity: 0.16, rotateX: 38, duration: 1 }, i);
      });
      tl.fromTo(q(".wr-bar i"), { scaleX: 1 / n }, { scaleX: 1, duration: n - 1 }, 0);
    });
  }, { scope: root });

  return (
    <section ref={root} className="wr bg-ivory" data-own>
      <div className="wr-sticky">
        <div className="container wr-grid">
          <div className="wr-side">
            <span className="kicker">{kicker}</span>
            <p className="wr-count" aria-hidden="true"><span className="wr-num">01</span> / {String(words.length).padStart(2, "0")}</p>
            <span className="wr-bar" aria-hidden="true"><i /></span>
          </div>
          <div className="wr-window">
            <ul className="wr-list">
              {words.map((w) => <li key={w} className="wr-item">{w}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
