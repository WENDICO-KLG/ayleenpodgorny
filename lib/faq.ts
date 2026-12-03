// Häufige Fragen pro Seite. Quelle für die sichtbare FAQ UND das FAQPage-JSON-LD (components/Faq.tsx).
// Nur Fakten, die bereits sichtbar auf der Website stehen. Keine Angaben zu Lehrbetrieb oder Berufsschule.
// Links im Antworttext: [Ankertext](/pfad/) – sichtbar als Link, im JSON-LD nur der Ankertext.

export type FaqItem = { q: string; a: string };

export const FAQ_HOME: FaqItem[] = [
  {
    q: "Wer ist Ayleen Podgorny?",
    a: "Ayleen Podgorny ist Head of Social Media bei Wendico, Model und Mediamatikerin EFZ in Ausbildung. Sie lebt in Zürich und ist im 1. Lehrjahr, der Abschluss ist voraussichtlich 2030.",
  },
  {
    q: "Wo lebt Ayleen Podgorny?",
    a: "Ayleen Podgorny lebt in Zürich, Schweiz. Zürich ist auch ihre Basis als Model.",
  },
  {
    q: "Was macht Ayleen Podgorny?",
    a: "Als Head of Social Media verantwortet Ayleen Podgorny die Kanäle von Wendico: Ideen, Redaktionsplan, Foto- und Videoproduktion und Auswertung. Als Model steht sie für Editorial, Kampagne, Beauty und Content vor der Kamera ([Model](/model/)). Dazu macht sie die [Lehre als Mediamatikerin EFZ](/lehre/).",
  },
  {
    q: "War Ayleen Podgorny bei SRF Kids?",
    a: "Ja. 2023–2024 war Ayleen Podgorny SRF Kids Reporterin und hat Podcasts und Interviews aufgenommen. Drei Beiträge sind auf srf.ch veröffentlicht, verlinkt im [Portfolio unter SRF Kids](/portfolio/#srf-kids).",
  },
  {
    q: "Wie kann man Ayleen Podgorny kontaktieren?",
    a: "Über LinkedIn oder geschäftlich über eine Anfrage bei Wendico. Beide Wege stehen auf der [Kontaktseite](/kontakt/).",
  },
];

export const FAQ_LEHRE: FaqItem[] = [
  {
    q: "Was ist Mediamatiker/in EFZ?",
    a: "Mediamatikerin EFZ ist eine vierjährige berufliche Grundbildung in der Schweiz. Sie verbindet Gestaltung, Kommunikation, Informatik und Projektarbeit.",
  },
  {
    q: "Was gehört zur Mediamatik?",
    a: "Gestaltung: Bild, Grafik, Video, Audio und Web gestalten. Kommunikation: Inhalte planen, Zielgruppen erreichen, Marketing. Informatik: Geräte, Software und Webtechnik einrichten und betreuen. Projekte: Planen, organisieren und präsentieren.",
  },
  {
    q: "In welchem Lehrjahr ist Ayleen Podgorny?",
    a: "Ayleen Podgorny ist im 1. Lehrjahr als Mediamatikerin EFZ. Lehrbeginn war 2026.",
  },
  {
    q: "Wann schliesst Ayleen Podgorny die Lehre ab?",
    a: "Der Abschluss als Mediamatikerin EFZ ist voraussichtlich 2030.",
  },
  {
    q: "Welche Projekte sind in der Lehre entstanden?",
    a: "Der Social-Media-Workshop [«Make it Click!»](/portfolio/#make-it-click), der [Workshop-Flyer](/portfolio/#flyer), eine [Visitenkarte mit Logo](/portfolio/#visitenkarte) und ein [Kennenlern-Bingo](/portfolio/#bingo). Alle stehen im Portfolio.",
  },
];

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Antworttext ohne Link-Markup (für JSON-LD und llms-full.txt). */
export const plain = (text: string) => text.replace(LINK, "$1");

/** Zerlegt den Antworttext in Text- und Link-Teile (für die sichtbare FAQ). */
export function parts(text: string): ({ text: string } | { text: string; href: string })[] {
  const out: ({ text: string } | { text: string; href: string })[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index! > last) out.push({ text: text.slice(last, m.index) });
    out.push({ text: m[1], href: m[2] });
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}
