"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import Img from "@/components/Img";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/gsap";
import type { ImgName } from "@/lib/site";
import "./showpieces.css";

// Lichtkegel über einem echten Foto: das Bild liegt gedimmt in Schwarz-Weiss, ein runder
// Ausschnitt zeigt es in Farbe. Mit Maus folgt der Kegel dem Zeiger, sonst (Touch) wandert
// er beim Scrollen über das Bild. Nur transform (Linse + gegenläufiges Bild), kein Repaint.
export default function Spotlight({ img, alt, kicker, line }: { img: ImgName; alt: string; kicker: string; line: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const frame = root.current!.querySelector<HTMLElement>(".spot-frame")!;
      const lens = frame.querySelector<HTMLElement>(".spot-lens")!;
      const inner = frame.querySelector<HTMLElement>(".spot-inner")!;
      let w = 0, h = 0, r = 0;
      const measure = () => {
        w = frame.offsetWidth; h = frame.offsetHeight; r = lens.offsetWidth / 2;
        inner.style.width = `${w}px`; inner.style.height = `${h}px`;
      };
      measure();
      const ro = new ResizeObserver(measure); ro.observe(frame);

      let tx = 0.5, ty = 0.4, x = 0.5, y = 0.4, pointer = false, raf = 0, live = false, progress = 0;
      const path = (p: number) => { tx = 0.22 + 0.56 * p; ty = 0.34 + 0.16 * Math.sin(p * Math.PI * 2); };
      const tick = () => {
        x += (tx - x) * 0.12; y += (ty - y) * 0.12;
        const px = x * w - r, py = y * h - r;
        lens.style.transform = `translate3d(${px}px, ${py}px, 0)`;
        inner.style.transform = `translate3d(${-px}px, ${-py}px, 0)`;
        raf = live ? requestAnimationFrame(tick) : 0;
      };
      const start = () => { if (!raf) raf = requestAnimationFrame(tick); };
      const st = ScrollTrigger.create({
        trigger: frame, start: "top bottom", end: "bottom top",
        onToggle: (s) => { live = s.isActive; if (live) start(); },
        onUpdate: (s) => { progress = s.progress; if (!pointer) path(progress); },
      });
      path(st.progress); x = tx; y = ty;

      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const b = frame.getBoundingClientRect();
        pointer = true; tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height;
      };
      const leave = () => { pointer = false; path(progress); };
      if (fine) { frame.addEventListener("pointermove", move); frame.addEventListener("pointerleave", leave); }
      return () => {
        ro.disconnect(); st.kill(); cancelAnimationFrame(raf); live = false;
        frame.removeEventListener("pointermove", move); frame.removeEventListener("pointerleave", leave);
      };
    });
  }, { scope: root });

  return (
    <section ref={root} className="spot dark" data-own>
      <div className="container spot-grid">
        <div className="spot-text">
          <span className="kicker">{kicker}</span>
          <p className="spot-line">{line}</p>
        </div>
        <figure className="spot-frame">
          <div className="spot-base"><Img name={img} alt={alt} sizes="(max-width: 899px) calc(100vw - 2.5rem), 34rem" /></div>
          <div className="spot-lens" aria-hidden="true">
            <div className="spot-inner"><Img name={img} alt="" sizes="(max-width: 899px) calc(100vw - 2.5rem), 34rem" /></div>
          </div>
        </figure>
      </div>
    </section>
  );
}
