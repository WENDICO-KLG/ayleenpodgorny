"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import "./showpieces.css";

// Runder Stempel mit AP-Monogramm und umlaufendem Schriftring. Der Ring dreht sich langsam
// (beim Scrollen schneller), mit der Maus zieht der Stempel magnetisch zum Zeiger.
// Touch: nur Drehung, keine Hover-Abhängigkeit. Ohne Bewegung: ruhender Stempel.
export default function MagneticBadge({ ring, href, label, caption }: { ring: string; href: string; label: string; caption: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const badge = q(".mb-badge")[0] as HTMLElement;
      const spin = gsap.to(q(".mb-ring"), { rotation: 360, duration: 28, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
      const boost = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", onUpdate: (s) => {
        const v = Math.min(6, 1 + Math.abs(s.getVelocity()) / 400);
        gsap.to(spin, { timeScale: v, duration: 0.3, overwrite: true, onComplete: () => { gsap.to(spin, { timeScale: 1, duration: 1.2 }); } });
      } } });
      gsap.from(badge, { scale: 0.6, opacity: 0, rotate: -40, duration: 1.4, scrollTrigger: { trigger: root.current, start: "top 75%" } });

      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => { boost.kill(); };
      const xTo = gsap.quickTo(badge, "x", { duration: 0.8, ease: "power3" });
      const yTo = gsap.quickTo(badge, "y", { duration: 0.8, ease: "power3" });
      const sec = root.current!;
      const move = (e: PointerEvent) => {
        const b = badge.getBoundingClientRect();
        const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
        const d = Math.hypot(dx, dy), reach = b.width * 1.6;
        const k = d < reach ? 0.35 * (1 - d / reach) + 0.12 : 0;
        xTo(dx * k); yTo(dy * k);
      };
      const leave = () => { xTo(0); yTo(0); };
      sec.addEventListener("pointermove", move); sec.addEventListener("pointerleave", leave);
      return () => { boost.kill(); sec.removeEventListener("pointermove", move); sec.removeEventListener("pointerleave", leave); };
    });
  }, { scope: root });

  const chars = `${ring} · `;
  return (
    <section ref={root} className="mb bg-cream" data-own>
      <div className="container mb-inner">
        <a className="mb-badge" href={href} target="_blank" rel="noopener noreferrer">
          <svg className="mb-ring" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
            <defs><path id="mb-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
            <text><textPath href="#mb-circle" textLength="489">{chars}</textPath></text>
          </svg>
          <img className="mb-mono" src="/brand/monogramm-ap-weiss.png" alt="" aria-hidden="true" width="569" height="602" loading="lazy" decoding="async" />
          <span className="visually-hidden">{label}</span>
        </a>
        <p className="mb-cap kicker">{caption}</p>
      </div>
    </section>
  );
}
