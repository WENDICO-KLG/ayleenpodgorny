"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Reveal-on-scroll (reines CSS, Styles in globals.css → "Reveal-Utilities"):
//   .reveal         blendet ein und steigt leicht auf
//   .reveal-img     Bild-Rahmen öffnet sich von unten (clip-path), Bild zoomt sanft auf 1
//   [data-stagger]  direkte Kinder erscheinen nacheinander (80 ms Abstand)
//   style="--d: .2s" verzögert ein Element zusätzlich.
// Ohne JS oder bei reduzierter Bewegung bleibt alles sofort sichtbar.
const SEL = ".reveal:not(.in), .reveal-img:not(.in), [data-stagger]:not(.in)";

export default function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    (window as Window & { __apReady?: boolean }).__apReady = true;
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(SEL).forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }, // threshold 0: .reveal-img ist per clip-path geschlossen (Ratio bleibt 0),
    );
    const seen = new WeakSet<Element>();
    // Seiteninhalt kann nach diesem Effekt hydrieren/streamen → neu hinzukommende Elemente ebenfalls beobachten
    const scan = () => document.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (el.hasAttribute("data-stagger")) Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i)));
      io.observe(el);
    });
    scan();
    let raf = 0;
    const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); cancelAnimationFrame(raf); };
  }, [pathname]);
  return null;
}
