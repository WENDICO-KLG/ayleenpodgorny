// Open-Graph-Bilder (1200×630 JPG) pro Seite → public/og/<seite>.jpg
// Nur echte Fotos aus public/img (siehe PHOTOS.md) + Monogramm aus public/brand + Website-Schriften.
// Schriften: TTF-Kopien der Website-Schriften in assets/og-fonts (aus app/fonts/*.woff2 mit fontTools konvertiert, Inter als statische 400er-Instanz,
// weil Satori kein WOFF2 lädt). Aufruf: node tools/og-images.mjs
// Zusätzlich: App-Icons (public/icon-192.png, icon-512.png, icon-maskable-512.png) aus dem Monogramm
// und public/favicon.ico aus public/favicon.png.
import sharp from "sharp";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const P = (...p) => join(ROOT, ...p);
const FONT = {
  serif: P("assets/og-fonts/instrument-serif-400.ttf"),
  italic: P("assets/og-fonts/instrument-serif-400-italic.ttf"),
  ui: P("assets/og-fonts/inter-400.ttf"),
};
const BORDEAUX = "#6b1424";
const WINE = "#3d0c15";
const CREAM = "#f3ebe1";
const BLUSH = "#e7d6c8";

const W = 1200, H = 630;
// Foto-Rahmen rechts (gerundet wie auf der Website)
const FRAME = { left: 676, top: 44, width: 480, height: 542, radius: 28 };

// title: Wörter in *Sternen* werden kursiv gesetzt (wie <Serif> auf der Website)
const PAGES = [
  { slug: "home", photo: "studio-frontal", focus: [0.45, 0.22], title: "Ayleen *Podgorny*", sub: "Mediamatikerin · Social Media · Model", kicker: "Zürich" },
  { slug: "model", photo: "studio-sw-sitzend", focus: [0.48, 0.28], title: "Vor der *Kamera*", sub: "Editorial · Kampagne · Beauty · Content", kicker: "Model" },
  { slug: "portfolio", photo: "workshop", focus: [0.74, 0.36], zoom: 2, title: "Ausgewählte *Arbeiten*", sub: "Social Media · SRF Kids · Gestaltung", kicker: "Portfolio" },
  { slug: "lehre", photo: "praesentation", focus: [0.54, 0.5], zoom: 2.2, title: "Meine *Lehre*", sub: "Mediamatikerin EFZ · 1. Lehrjahr", kicker: "Lehre" },
  { slug: "kontakt", photo: "nacht-farbig", focus: [0.47, 0.66], zoom: 1.9, title: "Sag *hallo*", sub: "Shootings · Social Media · Kooperationen", kicker: "Kontakt" },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Textebene (transparent, 1200×630) mit Satori/resvg aus Next.js (next/og): lädt TTF direkt,
// unabhängig von System-Schriften. sharp/Pango ignoriert unter macOS eigene Schriftdateien.
const { ImageResponse } = await import(P("node_modules/next/dist/compiled/@vercel/og/index.node.js"));
const FONTS = [
  { name: "Serif", data: readFileSync(FONT.serif), style: "normal", weight: 400 },
  { name: "Serif", data: readFileSync(FONT.italic), style: "italic", weight: 400 },
  { name: "Inter", data: readFileSync(FONT.ui), style: "normal", weight: 400 },
];
const h = (type, style, children) => ({ type, props: { style: { display: "flex", ...style }, children } });

async function textLayer(page) {
  const [plain, ital] = page.title.split("*");
  const longest = Math.max(plain.trim().length, ital.trim().length);
  const size = longest > 10 ? 104 : 124;
  const tree = h("div", { width: W, height: H, flexDirection: "column", padding: "104px 0 0 72px", color: CREAM, fontFamily: "Inter" }, [
    h("div", { alignItems: "center", fontSize: 19, letterSpacing: 4, color: BLUSH }, [
      h("div", { width: 48, height: 2, background: BLUSH, marginRight: 16 }, []),
      `AYLEEN PODGORNY  ·  ${page.kicker.toUpperCase()}`,
    ]),
    h("div", { flexDirection: "column", fontFamily: "Serif", fontSize: size, lineHeight: 1, marginTop: 44, letterSpacing: -1 }, [
      h("div", {}, plain.trim()),
      h("div", { fontStyle: "italic" }, ital.trim()),
    ]),
    h("div", { fontSize: 25, marginTop: 34, opacity: 0.92 }, page.sub),
  ]);
  const res = new ImageResponse(tree, { width: W, height: H, fonts: FONTS });
  return Buffer.from(await res.arrayBuffer());
}

// Foto auf Rahmengrösse zuschneiden, Bildfokus (x,y in 0..1) bleibt sichtbar
async function framedPhoto(name, [fx, fy], zoom = 1) {
  const src = P("public/img", `${name}-1080.webp`);
  const meta = await sharp(src).metadata();
  const scale = Math.max(FRAME.width / meta.width, FRAME.height / meta.height) * zoom;
  const sw = Math.round(meta.width * scale), sh = Math.round(meta.height * scale);
  const left = Math.min(Math.max(Math.round(sw * fx - FRAME.width / 2), 0), sw - FRAME.width);
  const top = Math.min(Math.max(Math.round(sh * fy - FRAME.height / 2), 0), sh - FRAME.height);
  const mask = Buffer.from(`<svg width="${FRAME.width}" height="${FRAME.height}"><rect width="100%" height="100%" rx="${FRAME.radius}" fill="#fff"/></svg>`);
  return sharp(src).resize(sw, sh).extract({ left, top, width: FRAME.width, height: FRAME.height })
    .composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}

async function og(page) {
  const layers = [];
  // Hintergrund: Bordeaux mit leichtem Verlauf zu Wine, feine Linie wie im Site-Kicker
  const bg = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BORDEAUX}"/><stop offset="1" stop-color="${WINE}"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <rect x="${FRAME.left - 10}" y="${FRAME.top - 10}" width="${FRAME.width + 20}" height="${FRAME.height + 20}" rx="${FRAME.radius + 8}" fill="none" stroke="${BLUSH}" stroke-opacity=".35" stroke-width="1.5"/>
  </svg>`);
  layers.push({ input: await framedPhoto(page.photo, page.focus, page.zoom), left: FRAME.left, top: FRAME.top });

  layers.push({ input: await textLayer(page), left: 0, top: 0 });

  // Monogramm unten links
  const mono = await sharp(P("public/brand/monogramm-ap-weiss.png")).resize({ height: 64 }).png().toBuffer();
  layers.push({ input: mono, left: 72, top: H - 64 - 48 });

  const out = P("public/og", `${page.slug}.jpg`);
  await sharp(bg).composite(layers).jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(out);
  console.log(`${out.replace(ROOT + "/", "")}  ${Math.round(statSync(out).size / 1024)} KB`);
}

// App-Icons aus dem Monogramm: Bordeaux-Monogramm zentriert auf Cream (für Manifest / Android)
async function icon(size, file, { padding = 0.18 } = {}) {
  const inner = Math.round(size * (1 - padding * 2));
  const mono = await sharp(P("public/brand/monogramm-ap-bordeaux.png")).resize({ width: inner, height: inner, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: CREAM } })
    .composite([{ input: mono, gravity: "center" }]).png({ compressionLevel: 9 }).toFile(P("public", file));
  console.log(`public/${file}  ${Math.round(statSync(P("public", file)).size / 1024)} KB`);
}

// favicon.ico (16/32/48, PNG-Einträge) aus dem bestehenden public/favicon.png, damit /favicon.ico nicht 404 liefert
async function faviconIco() {
  const sizes = [16, 32, 48];
  const pngs = await Promise.all(sizes.map((s) => sharp(P("public/favicon.png")).resize(s, s).png().toBuffer()));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let offset = head.length;
  sizes.forEach((s, i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(s, e); head.writeUInt8(s, e + 1); head.writeUInt8(0, e + 2); head.writeUInt8(0, e + 3);
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(pngs[i].length, e + 8); head.writeUInt32LE(offset, e + 12);
    offset += pngs[i].length;
  });
  writeFileSync(P("public/favicon.ico"), Buffer.concat([head, ...pngs]));
  console.log(`public/favicon.ico  ${Math.round(statSync(P("public/favicon.ico")).size / 1024)} KB`);
}

mkdirSync(P("public/og"), { recursive: true });
for (const page of PAGES) await og(page);
await icon(192, "icon-192.png");
await icon(512, "icon-512.png");
// maskable: mehr Rand (Safe-Zone 80 %)
await icon(512, "icon-maskable-512.png", { padding: 0.24 });
await faviconIco();
