// Erzeugt public/llms-full.txt aus dem gebauten HTML (nach `npm run build`):
//   node tools/llms-full.mjs
// Liest den sichtbaren Inhalt von <main> jeder Seite (ohne aria-hidden-Teile, Skripte und reine
// Screenreader-Hinweise wie «öffnet in neuem Tab») und schreibt ihn als Markdown-Text.
// Keine Abhängigkeiten: kleiner HTML-Tokenizer, genügt für das von Next erzeugte, wohlgeformte HTML.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = (readFileSync(join(ROOT, "lib/site.ts"), "utf8").match(/SITE_URL = "([^"]+)"/) || [])[1];
if (!SITE_URL) throw new Error("SITE_URL nicht gefunden");

const PAGES = [
  { path: "/", file: "index.html", name: "Start" },
  { path: "/model/", file: "model.html", name: "Model" },
  { path: "/portfolio/", file: "portfolio.html", name: "Portfolio" },
  { path: "/lehre/", file: "lehre.html", name: "Lehre" },
  { path: "/kontakt/", file: "kontakt.html", name: "Kontakt" },
];

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const BLOCK = new Set(["p", "li", "dt", "dd", "summary", "figcaption", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "div", "section", "article", "ul", "ol", "dl", "figure", "details", "nav", "span.kicker"]);
const INLINE = new Set(["span", "em", "strong", "cite", "i", "b", "small"]);
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'", "#x27": "'" };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
  if (ENT[e] !== undefined) return ENT[e];
  if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
  return m;
});
const attrs = (s) => {
  const o = {};
  for (const m of s.matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) o[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? "");
  return o;
};

// Laut Projekt-Brief nennen llms-Dateien den Lehrbetrieb nicht: Kontext-Labels «Swisscom» werden hier weggelassen.
const clean = (t) => t
  .replace(/\s*\((?:öffnet|opens)[^)]*\)/g, "")
  .replace(/\s+bei Swisscom\b/g, "").replace(/\bSwisscom\s*/g, "")
  .replace(/\s+/g, " ").replace(/\s+([.,:;!?)»\]])/g, "$1").replace(/([«(\[])\s+/g, "$1").trim();

function extract(html) {
  const main = html.slice(html.indexOf("<main"), html.lastIndexOf("</main>"));
  const body = main.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<template[\s\S]*?<\/template>/gi, "");
  const out = []; // { kind, text }
  const stack = []; // { tag, hidden, block, kind, buf, href }
  let cur = null; // aktueller Textblock
  const hidden = () => stack.some((e) => e.hidden);
  const flush = () => {
    const text = clean(cur?.text ?? "");
    if (text) out.push({ kind: cur.kind, text });
    cur = null;
  };
  for (const m of body.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>|([^<]+)/g)) {
    if (m[5] !== undefined) {
      if (hidden()) continue;
      const t = decode(m[5]);
      if (!t.trim() && !cur) continue;
      if (!cur) cur = { kind: "p", text: "" };
      cur.text += t;
      continue;
    }
    const tag = m[2].toLowerCase();
    if (m[1]) {
      // schliessendes Tag: bis zum passenden öffnenden zurück
      let i = stack.length - 1;
      while (i >= 0 && stack[i].tag !== tag) i--;
      if (i < 0) continue;
      const [el] = stack.splice(i);
      if (INLINE.has(tag) && cur && !/\s$/.test(cur.text)) cur.text += " ";
      if (el.link && !hidden() && !el.hidden && el.cur !== cur && el.href) {
        // Link umschliesst ganze Blöcke (Karte, Track): URL als eigene Zeile nach dem Block
        flush(); out.push({ kind: "url", text: el.href });
      } else if (el.link && !hidden() && cur && !el.hidden) {
        const label = clean(cur.text.slice(el.start));
        if (label && el.href) cur.text = cur.text.slice(0, el.start) + (cur.text.slice(el.start).match(/^\s*/)[0]) + `[${label}](${el.href})`;
      }
      if (el.block && !el.hidden) flush();
      continue;
    }
    const a = attrs(m[3]);
    const cls = ` ${a.class || ""} `;
    // aria-hidden = Dekoration/Dubletten → weglassen. Screenreader-Texte (visually-hidden) bleiben drin,
    // ihre Hinweise «(öffnet … in neuem Tab)» werden unten entfernt. Zugeklappte Akkordeon-Inhalte (hidden) zählen mit.
    const isHidden = a["aria-hidden"] === "true";
    if (tag === "br") { if (cur) cur.text += " "; continue; }
    if (INLINE.has(tag) && cur && !/\s$/.test(cur.text)) cur.text += " "; // Wortgrenze zwischen Spans
    if (VOID.has(tag) || m[4]) continue;
    const kind = /^h[1-6]$/.test(tag) ? tag : tag === "li" ? "li" : tag === "summary" ? "summary" : tag === "dt" ? "dt" : tag === "dd" ? "dd" : / kicker /.test(cls) ? "kicker" : "p";
    const block = BLOCK.has(tag) || / kicker /.test(cls) || / track-cta /.test(cls);
    if (block && !isHidden && !hidden()) { flush(); cur = { kind, text: "" }; }
    const el = { tag, hidden: isHidden, block };
    if (tag === "a" && !hidden() && !isHidden) {
      if (!cur) cur = { kind: "p", text: "" };
      el.link = true; el.start = cur.text.length; el.cur = cur;
      const href = a.href || "";
      el.href = href.startsWith("#") ? null : href.startsWith("/") ? SITE_URL + href : href;
    }
    stack.push(el);
  }
  flush();
  return out;
}

function render(blocks) {
  const lines = [];
  let prev = null;
  for (const b of blocks) {
    if (prev && prev.kind === b.kind && prev.text === b.text) continue; // Dubletten (z. B. doppelte Navigation)
    if (/^h[1-6]$/.test(b.kind)) { lines.push("", `${"#".repeat(Math.min(+b.kind[1] + 1, 6))} ${b.text}`, ""); }
    else if (b.kind === "kicker") lines.push(`_${b.text}_`);
    else if (b.kind === "li") lines.push(`- ${b.text}`);
    else if (b.kind === "url") lines.push(`Link: ${b.text}`);
    else if (b.kind === "summary") lines.push("", `**${b.text}**`);
    else if (b.kind === "dt") lines.push(`- ${b.text}:`);
    else if (b.kind === "dd") { if (lines.at(-1)?.endsWith(":")) lines[lines.length - 1] += ` ${b.text}`; else lines.push(`  ${b.text}`); }
    else lines.push(b.text);
    prev = b;
  }
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

const DIR = join(ROOT, ".next/server/app");
let txt = `# Ayleen Podgorny – vollständiger Website-Text

> Ayleen Podgorny lebt in Zürich (Schweiz). Sie ist Head of Social Media bei Wendico, arbeitet als Model für Editorial, Kampagne, Beauty und Content und macht eine Lehre als Mediamatikerin EFZ (1. Lehrjahr, Lehrbeginn 2026, Abschluss voraussichtlich 2030). Früher war sie SRF Kids Reporterin (2023–2024); mit zwölf Jahren machte sie bei Filmkids eine Schauspiel- und Filmausbildung.

Automatisch erzeugt aus den Seiten von ${SITE_URL} (tools/llms-full.mjs). Kurzfassung: ${SITE_URL}/llms.txt
`;
for (const p of PAGES) {
  const html = readFileSync(join(DIR, p.file), "utf8");
  txt += `\n\n---\n\n## ${p.name}\n\nURL: ${SITE_URL}${p.path}\n\n${render(extract(html))}\n`;
}
writeFileSync(join(ROOT, "public/llms-full.txt"), txt.replace(/\n{3,}/g, "\n\n"));
console.log(`public/llms-full.txt geschrieben (${txt.length} Zeichen, ${PAGES.length} Seiten)`);
