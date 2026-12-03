// Strukturierte Daten (JSON-LD, schema.org) für Suchmaschinen und KI-Antwortmaschinen.
// Ein zusammenhängender Graph mit stabilen @ids:
//   SITE_URL/#person, /#website, /#wendico, /#filmkids, /#srf-kids, /#personimage, /#beruf-*, /lehre/#programm, /lehre/#efz,
//   <pfad>#webpage, <pfad>#breadcrumb, <pfad>#primaryimage
// Regeln: nur Fakten, die sichtbar auf der Website stehen. Den Lehrbetrieb und die Berufsschule
// NIE nennen (assertClean() bricht den Build ab). Kein FAQPage hier (liegt bei components/Faq.tsx).
import { LINKEDIN, SITE_NAME, SITE_URL, WENDICO, imgUrl, type ImgName } from "@/lib/site";

export type Node = Record<string, unknown>;
export const ref = (id: string) => ({ "@id": id });

export const ID = {
  person: `${SITE_URL}/#person`,
  website: `${SITE_URL}/#website`,
  wendico: `${SITE_URL}/#wendico`,
  filmkids: `${SITE_URL}/#filmkids`,
  srfKids: `${SITE_URL}/#srf-kids`,
  personImage: `${SITE_URL}/#personimage`,
  programm: `${SITE_URL}/lehre/#programm`,
  efz: `${SITE_URL}/lehre/#efz`,
  occModel: `${SITE_URL}/#beruf-model`,
  occSocial: `${SITE_URL}/#beruf-social-media`,
  occMediamatik: `${SITE_URL}/#beruf-mediamatik`,
};

const LANG = "de-CH";
// Zeitpunkt des Builds (Seiten sind statisch)
const BUILT = new Date().toISOString();

// Echte Pixelmasse der verlinkten Varianten (imgUrl(name, 1080)), mit sharp aus public/img gelesen.
// Neues Bild? Masse ergänzen: node -e 'require("sharp")("public/img/<name>-1080.webp").metadata().then(m=>console.log(m.width,m.height))'
const DIMS: Partial<Record<ImgName, [number, number]>> = {
  bambus: [1080, 1620],
  "studio-frontal": [1080, 1621],
  "studio-sw-sitzend": [1080, 1620],
  workshop: [1080, 1440],
  praesentation: [1080, 1397],
  "nacht-farbig": [1080, 1620],
  "make-it-click": [1080, 477],
  visitenkarte: [872, 564],
  bingo: [1080, 762],
};

/** ImageObject eines echten Fotos aus public/img (Variante bis 1080 px). */
export function imageObject(name: ImgName, caption: string, id?: string, extra: Node = {}): Node {
  const src = `${SITE_URL}${imgUrl(name, 1080)}`;
  const d = DIMS[name];
  return {
    "@type": "ImageObject",
    ...(id ? { "@id": id } : {}),
    url: src,
    contentUrl: src,
    ...(d ? { width: d[0], height: d[1] } : {}),
    caption,
    inLanguage: LANG,
    ...extra,
  };
}

// ---------- Globaler Graph (in app/layout.tsx, auf jeder Seite) ----------

const PERSON_DESC =
  "Ayleen Podgorny aus Zürich (Schweiz) ist Head of Social Media bei Wendico, Model für Editorial, Kampagne, Beauty und Content " +
  "und Mediamatikerin EFZ in Ausbildung (1. Lehrjahr, Lehrbeginn 2026, Abschluss voraussichtlich 2030). " +
  "Mit zwölf Jahren hat sie bei Filmkids eine Schauspiel- und Filmausbildung gemacht; 2023–2024 war sie SRF Kids Reporterin.";

const zurich = {
  "@type": "City",
  name: "Zürich",
  address: { "@type": "PostalAddress", addressLocality: "Zürich", addressRegion: "ZH", addressCountry: "CH" },
};

export const siteGraph: Node = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ID.website,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: PERSON_DESC,
      inLanguage: LANG,
      publisher: ref(ID.person),
      about: ref(ID.person),
      creator: ref(ID.wendico),
    },
    {
      "@type": "Person",
      "@id": ID.person,
      name: SITE_NAME,
      givenName: "Ayleen",
      familyName: "Podgorny",
      url: `${SITE_URL}/`,
      image: imageObject("bambus", "Ayleen Podgorny lacht vor einer Bambuswand", ID.personImage),
      description: PERSON_DESC,
      jobTitle: ["Head of Social Media", "Model", "Mediamatikerin EFZ in Ausbildung"],
      worksFor: ref(ID.wendico),
      hasOccupation: [ref(ID.occSocial), ref(ID.occModel), ref(ID.occMediamatik)],
      alumniOf: ref(ID.filmkids),
      homeLocation: zurich,
      knowsAbout: ["Mediamatik", "Social Media", "Fotografie", "Video", "Präsentation", "Podcast", "Schauspiel", "Modeln", "Gestaltung", "Adobe", "Procreate"],
      knowsLanguage: { "@type": "Language", name: "Deutsch", alternateName: "de" },
      sameAs: [LINKEDIN],
    },
    { "@type": "Organization", "@id": ID.wendico, name: "Wendico", url: WENDICO },
    { "@type": "Organization", "@id": ID.filmkids, name: "Filmkids", description: "Schauspiel- und Filmausbildung, die Ayleen Podgorny mit zwölf Jahren gemacht hat." },
    {
      "@type": "Occupation",
      "@id": ID.occSocial,
      name: "Head of Social Media",
      description: "Verantwortet die Social-Media-Kanäle von Wendico: Ideen, Redaktionsplan, Foto- und Videoproduktion und Auswertung.",
      occupationLocation: zurich,
    },
    {
      "@type": "Occupation",
      "@id": ID.occModel,
      name: "Model",
      description: "Model für Editorial, Kampagne, Beauty und Content mit Basis in Zürich.",
      occupationLocation: zurich,
    },
    {
      "@type": "Occupation",
      "@id": ID.occMediamatik,
      name: "Mediamatikerin EFZ",
      description: "In Ausbildung: 1. Lehrjahr, Lehrbeginn 2026, Abschluss voraussichtlich 2030.",
      occupationLocation: zurich,
      qualifications: ref(ID.efz),
    },
    {
      "@type": "EducationalOccupationalProgram",
      "@id": ID.programm,
      name: "Mediamatiker/in EFZ",
      url: `${SITE_URL}/lehre/`,
      description: "Vierjährige berufliche Grundbildung in der Schweiz. Sie verbindet Gestaltung, Kommunikation, Informatik und Projektarbeit.",
      programType: "Berufliche Grundbildung (Lehre)",
      educationalCredentialAwarded: ref(ID.efz),
      timeToComplete: "P4Y",
    },
    {
      // Abschluss des Programms (noch nicht erworben, daher kein hasCredential an der Person)
      "@type": "EducationalOccupationalCredential",
      "@id": ID.efz,
      name: "Mediamatiker/in EFZ",
      credentialCategory: "Eidgenössisches Fähigkeitszeugnis (EFZ)",
    },
  ],
};

// ---------- Graph pro Seite ----------

export type PageType = "WebPage" | "ProfilePage" | "CollectionPage" | "ContactPage";

export type PageGraphInput = {
  /** Anzeigename im Breadcrumb ("Start" für die Startseite) */
  name: string;
  /** Pfad mit Slash am Ende, z. B. "/model/" */
  path: string;
  description: string;
  type?: PageType;
  /** Hauptbild der Seite (echtes Foto) + Bildbeschreibung */
  image?: { name: ImgName; alt: string };
  /** @id der Hauptentität (Standard: Person) */
  mainEntity?: string;
  /** weitere Themen der Seite (zusätzlich zur Person) */
  about?: string[];
  /** zusätzliche Knoten im Graph der Seite */
  extra?: Node[];
};

export function pageGraph({ name, path, description, type = "WebPage", image, mainEntity = ID.person, about = [], extra = [] }: PageGraphInput): Node {
  const url = `${SITE_URL}${path}`;
  const home = path === "/";
  const crumbs = [{ "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` }];
  if (!home) crumbs.push({ "@type": "ListItem", position: 2, name, item: url });
  const primary = image ? imageObject(image.name, image.alt, `${url}#primaryimage`, { representativeOfPage: true }) : null;

  const graph: Node[] = [
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name: home ? `${SITE_NAME} – Mediamatikerin, Social Media & Model aus Zürich` : `${name} | ${SITE_NAME}`,
      description: clean(description),
      inLanguage: LANG,
      isPartOf: ref(ID.website),
      about: about.length ? [ref(ID.person), ...about.map(ref)] : ref(ID.person),
      mainEntity: ref(mainEntity),
      breadcrumb: ref(`${url}#breadcrumb`),
      ...(primary ? { primaryImageOfPage: ref(`${url}#primaryimage`), image: ref(`${url}#primaryimage`) } : {}),
      dateModified: BUILT,
    },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: crumbs },
    ...(primary ? [primary] : []),
    ...extra,
  ];
  return assertClean({ "@context": "https://schema.org", "@graph": graph });
}

// ---------- Portfolio: Arbeiten und SRF-Kids-Beiträge ----------

type Project = { id: string; kind: string; title: string; text: string; href: string; img: ImgName; alt: string };
type Episode = { kind: string; title: string; text: string; href: string };

/** Knoten für /portfolio/: ItemList (#arbeiten) mit eigenen Projekten und SRF-Kids-Beiträgen. */
export function portfolioGraph(projects: Project[], episodes: Episode[]): Node[] {
  const base = `${SITE_URL}/portfolio/`;
  const works: Node[] = projects.map((p) => ({
    "@type": "CreativeWork",
    "@id": `${base}#${p.id}`,
    name: p.title.replace(/\*/g, ""),
    genre: p.kind,
    description: p.text,
    url: p.href,
    image: imageObject(p.img, p.alt),
    creator: ref(ID.person),
    inLanguage: LANG,
  }));
  // Nur Beiträge, die auf der Seite ausdrücklich «Podcast» heissen, werden PodcastEpisode; sonst CreativeWork.
  // Keine Daten/Dauern (stehen nicht auf der Seite).
  const media: Node[] = episodes.map((e, i) => ({
    "@type": /podcast/i.test(e.kind) ? "PodcastEpisode" : "CreativeWork",
    "@id": `${base}#srf-kids-${i + 1}`,
    name: e.title,
    description: e.text,
    url: e.href,
    publisher: ref(ID.srfKids),
    contributor: ref(ID.person),
    inLanguage: LANG,
  }));
  return [
    { "@type": "Organization", "@id": ID.srfKids, name: "SRF Kids", url: "https://www.srf.ch/kids" },
    {
      "@type": "ItemList",
      "@id": `${base}#arbeiten`,
      name: "Ausgewählte Arbeiten von Ayleen Podgorny",
      numberOfItems: works.length + media.length,
      itemListElement: [...works, ...media].map((w, i) => ({ "@type": "ListItem", position: i + 1, item: ref(w["@id"] as string) })),
    },
    ...works,
    ...media,
  ];
}

// ---------- Schutz: Lehrbetrieb und Berufsschule nie in strukturierten Daten ----------

const FORBIDDEN = /swisscom|berufsschule/i;

/** Entfernt Nennungen des Lehrbetriebs aus sichtbaren Seitentexten, die als description übernommen werden. */
function clean(s: string) {
  return s.replace(/\s+bei Swisscom/gi, "").replace(/\s*\(?Swisscom\)?/gi, "").replace(/\s{2,}/g, " ").trim();
}

export function assertClean<T>(data: T): T {
  if (FORBIDDEN.test(JSON.stringify(data))) throw new Error("JSON-LD darf den Lehrbetrieb bzw. die Berufsschule nicht nennen (lib/schema.ts).");
  return data;
}

assertClean(siteGraph);
