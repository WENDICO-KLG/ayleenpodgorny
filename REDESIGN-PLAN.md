# Redesign plan (branch `redesign`)

Goal: polished rework of the whole Ayleen Podgorny site. Keep the SAME design language
(wine/bordeaux/cream/ivory palette from app/globals.css, Instrument Serif + Inter + Mrs Saint Delafield,
editorial mood, same pages/structure), but cleaner layout and clean, smooth, restrained animations
(GSAP + Lenis already in the repo; 60fps, transform/opacity only, respect prefers-reduced-motion,
content visible without JS). Ayleen is a minor: tasteful, no private photos.

## Hard rules
- ONLY real photos. Sources: assets/images/originale/** (NOT 99-privat-nicht-verwenden), assets/images/freigestellt/
  cutouts made from real photos (jimdo-*, hero-portrait*), and Google Drive:
  ~/Library/CloudStorage/GoogleDrive-info.wendico@gmail.com/Meine Ablage/wendico/buchhaltung/Ayleen Podgorny (34 photos, read-only, copy only).
- NO AI-generated images anywhere: everything in assets/images/ai-png/, ai-verworfen/, web-alt/ derived from AI,
  and the "08-editorial" images (ed-*.webp: ed-blazer, ed-kinn, ed-sitzend, ed-close, ed-kamera, ed-wide) must no longer be used.
  AI only for utility edits (background removal/cutouts, e.g. tools/freistellen.swift with Apple Vision).
- Never push, never merge to main, never deploy to production (--prod), no DNS changes. Draft deploys only.
- Login removed at go-live (2026-12-04): proxy.ts only handles noindex outside production. Never print secrets.
- Read AGENTS.md: Next.js 16 has breaking changes, check node_modules/next/dist/docs before writing code.

## Hero (home) – must match reference /Users/panat.ruangsri/JARVIS/workspace/uploads/2026-11-29/864ba253-image.png
- Page background dark (wine/night). Hero = large photo inside a framed panel with rounded corners and small inset margin.
- Huge serif name "AYLEEN PODGORNY" (or "AYLEEN.P" style) across the top in bordeaux/wine, edge to edge, cropped by the frame.
- The person stands IN FRONT of the giant title: background photo layer -> title layer -> cutout of the SAME photo
  (identical position/scale) on top, so her head overlaps the letters.
- Bottom-left: short uppercase condensed-serif tagline in wine with one italic word, e.g. "ENTDECKE DEN WEG, / DEN *sie* / GEHT"
  (German copy, fit the brand), and a small pill button below (bordeaux, cream text, e.g. "Kontakt").
- Right edge: circular wine badge with the AP monogram (public/brand/monogramm-ap-weiss.png), half overlapping the frame, slowly rotating ring text optional.
- Animations: frame scales/clips open on load, title letters rise in, cutout fades/slides up slightly after, subtle scroll parallax
  (title moves slower than the person). Mobile: portrait crop, title still huge, tagline + button below the subject.

## Work split
1. Photos (in worktree redesign, branch redesign) – FIRST. Owns assets/, public/img/, tools/, lib/images.json, image constants in lib/site.ts,
   PHOTOS.md (table: file -> source photo -> used where). Picks hero photo + makes hero cutout (same framing as background).
2. Hero & system (worktree ayleenpodgorny-wt/hero, branch redesign-hero) – owns app/layout.tsx, app/globals.css, app/page.tsx,
   components/Header.tsx, Footer.tsx, components/fx/HeroHome.tsx, PageTransition, SmoothScroll, Motion, RevealObserver, lib/gsap.ts.
3. Pages (worktree ayleenpodgorny-wt/pages, branch redesign-pages) – owns all other app/*/page.tsx, components/Blocks.tsx, Type.tsx,
   Graphics.tsx, Marquee.tsx, Img.tsx and all other components/fx/* (RoleDeck, ZoomLines, ...). Puts new styles in a NEW file
   app/sections.css imported from those pages/components (do not edit globals.css except via the hero agent).
4. Merge & QA: merge redesign-hero + redesign-pages into redesign, build, Playwright desktop 1440 + mobile 390 screenshots of every page, fix.
5. Draft preview deploy on Netlify site "ayleen-podgrorny" (id e042a30f-7fed-4b0a-bac4-efa765756e47) WITHOUT --prod.

## Motion API (hero agent, branch redesign-hero)
Unchanged and still supported (components/fx/Motion.tsx): `.mix`/`.serif-title` line reveal, `.page-hero`, `.photo/.journey-img/.tab-media/.contact-media`
clip reveal, `data-speed`, `data-hscroll`, `data-count`/`.fact strong`/`.bar-val`, `data-words`, `data-sign`, `data-draw`, `.journey`, `.chips`, `.sedcard`, `.week`,
`.marquee-track`, `data-own` (opt out). Durations/eases were softened (no back-out bounces, no random rotation on chips, smaller zooms).
New CSS utilities (components/fx/RevealObserver.tsx + globals.css "Reveal-Utilities"), no GSAP needed:
- `.reveal` – fade + rise (as before; `<R>` uses it). `style="--d:.2s"` adds a delay.
- `.reveal-img` – put on the image wrapper (needs `overflow:hidden`): frame opens from the bottom via clip-path, the img zooms 1.12 → 1.
  Motion.tsx skips elements that have `.reveal-img`, so `.photo.reveal-img` is safe (CSS wins).
- `data-stagger` – direct children appear one after another (80 ms apart).
All hidden only with `.js` + `prefers-reduced-motion: no-preference`; a 4 s failsafe in layout.tsx removes `.js` if the app never hydrates.
Page transitions: 260 ms cover + 300 ms reveal (wine curtain with AP monogram), no curtain on first load. `enterDelay()` now 0.1 s (first load) / 0.25 s (after navigation).
Header: `.site-header.is-over` (transparent on home hero), mobile menu stays mounted (`data-open`, `inert`), focus trap + Escape.
