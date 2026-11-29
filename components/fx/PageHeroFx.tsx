"use client";

import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";
import { enterDelay, gsap, MOTION_OK, SplitText } from "@/lib/gsap";

// Unterseiten-Hero: ruhiger Auftritt (Rahmen öffnet sich, Titelzeilen steigen auf),
// danach leichte Scroll-Tiefe im Bild. Nur transform/opacity/clip-path; ohne JS ist alles sichtbar.
export default function PageHeroFx({ children, className }: { children: ReactNode; className: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, (ctx) => {
      const q = gsap.utils.selector(root);
      const d = enterDelay();
      const start = performance.now();
      const frame = q(".ph-frame")[0];
      const img = q(".ph-frame img")[0];
      const h1 = q("h1")[0] as HTMLElement | undefined;

      const tl = gsap.timeline({ delay: d });
      if (frame) tl.from(frame, { clipPath: "inset(10% 8% 10% 8% round 2rem)", duration: 1.4, ease: "apio" }, 0);
      if (img) tl.from(img, { scale: 1.16, duration: 1.8 }, 0);
      tl.from(q(".ph-kicker, .ph-lead, .ph-meta > *"), { opacity: 0, y: 14, duration: 0.9, stagger: 0.07 }, 0.5);

      // Titel zeilenweise, erst wenn die Schriften geladen sind (korrekte Umbrüche)
      let split: SplitText | undefined;
      if (h1) {
        gsap.set(h1, { autoAlpha: 0 });
        document.fonts.ready.then(() => ctx.add(() => {
          if (!h1.isConnected) return;
          gsap.set(h1, { autoAlpha: 1 });
          split = SplitText.create(h1, { type: "lines", mask: "lines", linesClass: "ph-line" });
          const waited = (performance.now() - start) / 1000;
          gsap.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, delay: Math.max(0, d + 0.2 - waited), onComplete: () => split?.revert() });
        }));
      }

      if (img) gsap.fromTo(img, { yPercent: -3 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      return () => split?.revert();
    });
  }, { scope: root });

  return <section ref={root} className={className} data-own>{children}</section>;
}
