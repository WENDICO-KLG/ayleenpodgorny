"use client";

import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

// Einmal registrieren (nur im Browser)
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase);
  CustomEase.create("ap", "0.22, 1, 0.36, 1");
  CustomEase.create("apio", "0.76, 0, 0.24, 1");
  gsap.defaults({ ease: "ap", duration: 1 });
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 900px) and (prefers-reduced-motion: no-preference)";

// Verzögerung für Einstiegs-Animationen: erstes Laden sofort (kein Vorhang),
// nach einem Seitenwechsel kurz warten, bis der Vorhang (~0.3 s) die Seite freigibt.
export function enterDelay() {
  return performance.now() < 2500 ? 0.1 : 0.25;
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin };
