"use client";

import type Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/site";

type Phase = "idle" | "cover" | "reveal";
export const COVER_MS = 260; // Vorhang fährt hoch
export const REVEAL_MS = 300; // Vorhang gibt die neue Seite frei
const FAILSAFE_MS = 2500; // falls die Route nicht wechselt (Fehler, gleiche Seite), Vorhang trotzdem öffnen

// Kurzer Seitenübergang (< 600 ms): Weinrot-Vorhang mit Monogramm deckt ab, es wird navigiert,
// der Vorhang zieht nach oben weg. Beim ersten Laden gibt es keinen Vorhang (Hero erscheint sofort).
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const pending = useRef<string | null>(null);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const reveal = () => {
    clear();
    setPhase("reveal");
    later(() => { setPhase("idle"); pending.current = null; }, REVEAL_MS);
  };

  useEffect(() => clear, []);

  // Klicks auf interne Links abfangen (Capture-Phase, vor dem Next-Link-Handler)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onClick = (e: MouseEvent) => {
      if (reduced.matches || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      const url = new URL(href, location.href);
      if (url.pathname === location.pathname) return; // gleiche Seite (z. B. Anker): normal
      e.preventDefault();
      e.stopPropagation();
      if (pending.current) return;
      pending.current = url.pathname + url.search + url.hash;
      router.prefetch(pending.current);
      setPhase("cover");
      later(() => router.push(pending.current!, { scroll: false }), COVER_MS);
      later(reveal, COVER_MS + FAILSAFE_MS);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  // Neue Seite ist da: nach oben springen, Vorhang wegziehen
  useEffect(() => {
    if (!pending.current) return;
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    requestAnimationFrame(() => requestAnimationFrame(reveal));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div className="pt" data-phase={phase} aria-hidden="true">
      <img className="pt-mark" src={BRAND.monogrammWeiss} alt="" width="45" height="48" />
    </div>
  );
}
