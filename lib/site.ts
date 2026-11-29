// Zentrale Website-Konfiguration
import images from "./images.json";

export const SITE_NAME = "Ayleen Podgorny";
export const SITE_URL = "https://ayleenpodgorny.ch"; // vor dem Livegang anpassen
export const SITE_DESCRIPTION =
  "Ayleen Podgorny aus Zürich: Mediamatikerin in Ausbildung bei Swisscom, Head of Social Media bei Wendico, Synchronized Skaterin im Team Starlight Switzerland und Model.";

// Optional: persönliche E-Mail. Leer = Kontaktseite zeigt nur LinkedIn und Wendico.
export const CONTACT_EMAIL = "";
export const LINKEDIN = "https://www.linkedin.com/in/ayleen-podgorny-858a6b428/";
export const WENDICO = "https://wendico.ch";
export const WENDICO_KONTAKT = "https://wendico.ch/kontakt";

export const NAV = [
  { href: "/ueber-mich/", label: "Über mich" },
  { href: "/social-media/", label: "Social Media" },
  { href: "/leistungssport/", label: "Eiskunstlauf" },
  { href: "/model/", label: "Model" },
  { href: "/portfolio/", label: "Portfolio" },
] as const;

// Hauptnavigation im Header – identisch mit Produktion (main): Start (Wortmarke) · Model · Eiskunstlauf · Portfolio · Kontakt (Button)
export const HEADER_NAV = [
  { href: "/model/", label: "Model" },
  { href: "/leistungssport/", label: "Eiskunstlauf" },
  { href: "/portfolio/", label: "Portfolio" },
] as const;

export const NAV_ARCHIVE = [
  { href: "/srf-kids/", label: "SRF Kids (2023–2024)" },
  { href: "/filmkids/", label: "Filmkids" },
] as const;

// Bilder: Basisnamen in public/img (Varianten -640/-1080/-1800.webp + .jpg, siehe tools/build-images.mjs).
// NUR echte Fotos (Übersicht mit Quelle und Verwendung: PHOTOS.md). Keine KI-Bilder.
export const IMG = {
  // Hero-Ebenen (Studio-Shooting, Foto fe1f00cd): Hintergrund + deckungsgleicher Freisteller.
  // Breiten: wide 640/1080/1600/2400 (16:10, Desktop), tall 640/1080/1600 (2:3, Mobile).
  heroWideBg: "hero-wide-bg",
  heroWideCut: "hero-wide-cut",
  heroTallBg: "hero-tall-bg",
  heroTallCut: "hero-tall-cut",
  hero: "hero-tall-cut",
  // Studio-Shooting (Google Drive)
  studioFrontal: "studio-frontal",
  studioKniend: "studio-kniend",
  studioSwHaende: "studio-sw-haende",
  studioSwSitzend: "studio-sw-sitzend",
  studioHockerBlick: "studio-hocker-blick",
  studioSeitlich: "studio-seitlich",
  studioRoteLippen: "studio-rote-lippen",
  studioCreolen: "studio-creolen",
  studioHocker: "studio-hocker",
  studioHandHaar: "studio-hand-haar",
  studioQuer: "studio-quer",
  studioLiegend: "studio-liegend",
  studioProfil: "studio-profil",
  studioHandKopf: "studio-hand-kopf",
  studioHocke: "studio-hocke",
  studioSwPortrait: "studio-sw-portrait",
  studioHaendeKinn: "studio-haende-kinn",
  lowkeyHaende: "lowkey-haende",
  lowkeySchulter: "lowkey-schulter",
  lowkeyProfil: "lowkey-profil",
  lowkeyLocken: "lowkey-locken",
  // Lifestyle
  terrasse: "terrasse",
  sonnenbrille: "sonnenbrille",
  abendPark: "abend-park",
  bambus: "bambus",
  nachtFarbig: "nacht-farbig",
  nachtSw: "nacht-sw",
  nachtSwLachend: "nacht-sw-lachend",
  berge: "berge",
  kleiderstaender: "kleiderstaender",
  meer: "meer",
  palmen: "palmen",
  // Medien & Arbeit
  praesentation: "praesentation",
  workshop: "workshop",
  srf: "srf",
  srfGruppe: "srf-gruppe",
  srfRunde: "srf-runde",
  // Eiskunstlauf
  eisJubel: "eis-jubel",
  eisVier: "eis-vier",
  eisBewegung: "eis-bewegung",
  eisFormation: "eis-formation",
  eisTeam: "eis-team",
  eisBande: "eis-bande",
  eisPokal: "eis-pokal",
  eisMedaillen: "eis-medaillen",
  eisReise: "eis-reise",
  // Eigene Grafiken
  makeItClick: "make-it-click",
  visitenkarte: "visitenkarte",
  bingo: "bingo",
} as const;
export type ImgName = (typeof IMG)[keyof typeof IMG];

export const BRAND = {
  monogramm: "/brand/monogramm-ap-bordeaux.png",
  monogrammWeiss: "/brand/monogramm-ap-weiss.png",
};

// Bildfokus (object-position), damit Gesichter bei jedem Zuschnitt sichtbar bleiben
export const FOCUS: Partial<Record<ImgName, string>> = {
  "hero-wide-bg": "57% 30%",
  "hero-wide-cut": "57% 30%",
  "hero-tall-bg": "50% 25%",
  "hero-tall-cut": "50% 25%",
  "studio-frontal": "45% 25%",
  "studio-kniend": "48% 22%",
  "studio-sw-haende": "50% 25%",
  "studio-sw-sitzend": "48% 30%",
  "studio-hocker-blick": "45% 20%",
  "studio-seitlich": "60% 22%",
  "studio-rote-lippen": "50% 30%",
  "studio-creolen": "50% 25%",
  "studio-hocker": "48% 20%",
  "studio-hand-haar": "40% 35%",
  "studio-quer": "60% 35%",
  "studio-liegend": "70% 45%",
  "studio-profil": "45% 25%",
  "studio-hand-kopf": "50% 30%",
  "studio-hocke": "55% 25%",
  "studio-sw-portrait": "45% 25%",
  "studio-haende-kinn": "45% 30%",
  "lowkey-haende": "50% 40%",
  "lowkey-schulter": "45% 45%",
  "lowkey-profil": "55% 40%",
  "lowkey-locken": "50% 40%",
  terrasse: "45% 25%",
  sonnenbrille: "45% 40%",
  "abend-park": "50% 50%",
  bambus: "45% 28%",
  "nacht-farbig": "48% 55%",
  "nacht-sw": "50% 50%",
  "nacht-sw-lachend": "45% 45%",
  berge: "45% 40%",
  praesentation: "50% 38%",
  workshop: "62% 28%",
  srf: "55% 35%",
  "eis-jubel": "55% 48%",
  "eis-vier": "50% 30%",
  "eis-bewegung": "50% 40%",
  "eis-formation": "50% 45%",
  "eis-team": "50% 55%",
  "eis-reise": "30% 72%",
};

// Angezeigte Breite des Hero-Freistellers (für srcset und Preload)
export const HERO_SIZES = "(max-width: 900px) 100vw, 50vw";

// URL einer Bildvariante. Gibt es die gewünschte Breite nicht (kleines Original), wird die nächstkleinere
// bzw. kleinste vorhandene Breite genommen, damit nie eine fehlende Datei verlinkt wird.
export const imgUrl = (name: ImgName, w?: number) => {
  if (!w) return `/img/${name}.jpg`;
  const ws = (images as Record<string, { widths: number[] }>)[name]?.widths ?? [w];
  const best = ws.includes(w) ? w : (ws.filter((x) => x <= w).pop() ?? ws[0]);
  return `/img/${name}-${best}.webp`;
};
export const absUrl = (path: string) => `${SITE_URL}${path}`;
