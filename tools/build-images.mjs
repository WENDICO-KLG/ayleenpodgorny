// Erzeugt alle Website-Bilder in public/img/ als responsive WebP (640/1080/1800 px, Qualität 78) + JPEG-Fallback.
// NUR ECHTE FOTOS: assets/images/originale/** (Kamera, Jimdo, VSCO, Studio-Shooting aus Google Drive unter originale/drive/).
// Keine KI-Bilder (ai-png/, ai-verworfen/, web-alt/, 08-editorial "ed-*" sind ausgeschlossen).
// KI/Vision nur als Werkzeug: Freisteller der Hero-Person (tools/person-mask.swift, Apple Vision).
// Hero-Ebenen (Hintergrund + deckungsgleicher Freisteller) kommen aus assets/images/hero/, erzeugt mit tools/hero-layers.mjs.
// Übersicht aller Bilder: PHOTOS.md. Aufruf: node tools/build-images.mjs
import { promises as fs } from "node:fs";
import sharp from "sharp";

const OUT = "public/img";
const WIDTHS = [640, 1080, 1800];
const O = "assets/images/originale";
const D = `${O}/drive`;

// [Quelle, Name, Optionen]
export const PHOTOS = [
  // Studio-Shooting (Google Drive, Fotograf:in, unbearbeitete Exporte)
  [`${D}/studio-frontal-weisses-shirt_fe1f00cd.jpg`, "studio-frontal"],
  [`${D}/studio-kniend-schwarzes-top_1bc89a09.jpg`, "studio-kniend"],
  [`${D}/studio-sw-haende-kinn-hochformat_17fe2869.jpg`, "studio-sw-haende"],
  [`${D}/studio-sw-sitzend-laechelnd_3037ef9e.jpg`, "studio-sw-sitzend"],
  [`${D}/studio-hocker-blick-nach-oben_4170f3e3.jpg`, "studio-hocker-blick"],
  [`${D}/studio-weisses-shirt-seitlich-lachend_519a8a2e.jpg`, "studio-seitlich"],
  [`${D}/studio-portrait-rote-lippen_609d9018.jpg`, "studio-rote-lippen"],
  [`${D}/studio-portrait-laechelnd-creolen_63061c0c.jpg`, "studio-creolen"],
  [`${D}/studio-hocker-frontal_69c98c47.jpg`, "studio-hocker"],
  [`${D}/studio-hand-im-haar-quer_6d85649f.jpg`, "studio-hand-haar"],
  [`${D}/studio-portrait-quer-blick-seitlich_74903680.jpg`, "studio-quer"],
  [`${D}/studio-liegend-quer_7c020a08.jpg`, "studio-liegend"],
  [`${D}/studio-profil-weisses-shirt_b028646b.jpg`, "studio-profil"],
  [`${D}/studio-hand-auf-kopf_e62d8505.jpg`, "studio-hand-kopf"],
  [`${D}/studio-hocke-weisses-shirt_ec1a845f.jpg`, "studio-hocke"],
  [`${D}/studio-sw-portrait-schwarzes-top_fd526034.jpg`, "studio-sw-portrait"],
  [`${D}/studio-haende-kinn-farbig_IMG_0992.jpg`, "studio-haende-kinn"],
  [`${D}/lowkey-sw-haende-wange_IMG_5925.jpg`, "lowkey-haende"],
  [`${D}/lowkey-sw-schulter_IMG_5932.jpg`, "lowkey-schulter"],
  [`${D}/lowkey-sw-profil-blick-oben_IMG_5947.jpg`, "lowkey-profil"],
  [`${D}/lowkey-sw-locken_IMG_7519.jpg`, "lowkey-locken"],
  [`${D}/lifestyle-lachend-terrasse_IMG_0597.jpg`, "terrasse"],
  [`${D}/lifestyle-sonnenbrille-tuer_IMG_6969.jpg`, "sonnenbrille"],
  [`${D}/lifestyle-abend-park_IMG_7303.jpg`, "abend-park"],
  // Portrait / Lifestyle (Kamera, Jimdo, VSCO)
  [`${O}/01-portrait/portrait-bambus-lachend_IMG_0576.jpg`, "bambus"],
  [`${O}/01-portrait/nacht-laterne-farbig_IMG_5247.jpg`, "nacht-farbig"],
  [`${O}/01-portrait/nacht-laterne-sw_IMG_9584.png`, "nacht-sw"],
  [`${O}/01-portrait/nacht-laterne-sw-lachend_IMG_9585.png`, "nacht-sw-lachend"],
  [`${O}/02-lifestyle/berge-fotografiert-mit-handy_IMG_5187.jpg`, "berge"],
  [`${O}/02-lifestyle/jimdo-05-kleiderstaender-rueckenansicht.jpg`, "kleiderstaender"],
  [`${O}/06-mood/vsco-08-meer-steg.jpg`, "meer"],
  [`${O}/06-mood/vsco-10-palmen-himmel.jpg`, "palmen"],
  // Medien & Arbeit
  [`${O}/03-medien-arbeit/praesentation-am-laptop_IMG_0607.jpg`, "praesentation", { brighten: 1.55 }],
  [`${O}/03-medien-arbeit/jimdo-07-social-media-workshop-vortrag.jpg`, "workshop"],
  [`${O}/03-medien-arbeit/jimdo-21-srf-kids-schreibend.png`, "srf"],
  [`${O}/03-medien-arbeit/jimdo-11-srf-kids-treppe-gruppe.png`, "srf-gruppe"],
  [`${O}/03-medien-arbeit/jimdo-12-srf-kids-gespraechsrunde.png`, "srf-runde"],
  // Eiskunstlauf
  [`${O}/04-eiskunstlauf/jimdo-15-zwei-laeuferinnen-medaillen.jpg`, "eis-jubel"],
  [`${O}/04-eiskunstlauf/jimdo-19-vier-laeuferinnen.jpg`, "eis-vier"],
  [`${O}/04-eiskunstlauf/jimdo-20-laeuferinnen-in-bewegung.jpg`, "eis-bewegung"],
  [`${O}/04-eiskunstlauf/jimdo-13-team-auf-eis-sw.jpg`, "eis-formation"],
  [`${O}/04-eiskunstlauf/jimdo-18-team-auf-eis.jpg`, "eis-team"],
  [`${O}/04-eiskunstlauf/jimdo-16-team-hinter-bande.jpg`, "eis-bande"],
  [`${O}/04-eiskunstlauf/jimdo-17-pokal-medaillen.jpg`, "eis-pokal"],
  [`${O}/04-eiskunstlauf/jimdo-06-medaillen-haende.jpg`, "eis-medaillen"],
  [`${O}/04-eiskunstlauf/jimdo-14-team-kathedrale.jpg`, "eis-reise"],
  // Eigene Grafiken (von Ayleen gestaltet)
  [`${O}/05-grafiken/jimdo-09-make-it-click-workshop.png`, "make-it-click", { flatten: true }],
  [`${O}/05-grafiken/jimdo-08-visitenkarte-monogramm.png`, "visitenkarte", { flatten: true }],
  [`${O}/05-grafiken/jimdo-10-kennenlern-bingo-swisscom.png`, "bingo", { flatten: true }],
];

// Hero-Ebenen: Hintergrundfoto und Freisteller in IDENTISCHEM Rahmen (gleiche Pixelmasse, gleiche Breiten),
// damit sie übereinandergelegt exakt passen. Gleiche WebP-Qualität für beide Ebenen.
const H = "assets/images/hero";
const HERO = [
  // [bg, cut, Basisname, Breiten]
  [`${H}/hero-wide-bg.jpg`, `${H}/hero-wide-cut.png`, "hero-wide", [640, 1080, 1600, 2400]],
  [`${H}/hero-tall-bg.jpg`, `${H}/hero-tall-cut.png`, "hero-tall", [640, 1080, 1600]],
];

await fs.mkdir(OUT, { recursive: true });
const manifest = {};
const written = new Set();
const track = (f) => (written.add(f.split("/").pop()), f);

for (const [src, name, opt = {}] of PHOTOS) {
  let base = sharp(src).rotate();
  if (opt.brighten) base = base.modulate({ brightness: opt.brighten }).gamma(1.1);
  if (opt.flatten) base = base.flatten({ background: "#ffffff" });
  const buf = await base.toBuffer();
  const meta = await sharp(buf).metadata();
  const widths = WIDTHS.filter((w) => w < meta.width).concat(Math.min(meta.width, 1800)).filter((v, i, a) => a.indexOf(v) === i);
  for (const w of widths) await sharp(buf).resize({ width: w }).webp({ quality: 78 }).toFile(track(`${OUT}/${name}-${w}.webp`));
  const fw = Math.min(meta.width, 1080);
  await sharp(buf).resize({ width: fw }).jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(track(`${OUT}/${name}.jpg`));
  manifest[name] = { w: meta.width, h: meta.height, widths };
  console.log(`${name}: ${meta.width}×${meta.height} → ${widths.join("/")}`);
}

for (const [bg, cut, name, widths] of HERO) {
  const bm = await sharp(bg).metadata();
  const cm = await sharp(cut).metadata();
  if (bm.width !== cm.width || bm.height !== cm.height) throw new Error(`${name}: Hintergrund und Freisteller haben verschiedene Masse`);
  for (const w of widths) {
    await sharp(bg).resize({ width: w }).webp({ quality: 80 }).toFile(track(`${OUT}/${name}-bg-${w}.webp`));
    await sharp(cut).resize({ width: w }).webp({ quality: 80, alphaQuality: 95, smartSubsample: true }).toFile(track(`${OUT}/${name}-cut-${w}.webp`));
  }
  await sharp(bg).resize({ width: 1600 }).jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(track(`${OUT}/${name}-bg.jpg`));
  await sharp(cut).resize({ width: 1080 }).png({ compressionLevel: 9, palette: true, quality: 92 }).toFile(track(`${OUT}/${name}-cut.png`));
  manifest[`${name}-bg`] = { w: bm.width, h: bm.height, widths };
  manifest[`${name}-cut`] = { w: cm.width, h: cm.height, widths, alpha: true };
  console.log(`${name}: ${bm.width}×${bm.height} (Hintergrund + Freisteller) → ${widths.join("/")}`);
}

await fs.writeFile("lib/images.json", JSON.stringify(manifest, null, 2) + "\n");
// Nichts wird gelöscht: veraltete Dateien nur auflisten (von Hand in den Papierkorb verschieben).
const stale = (await fs.readdir(OUT)).filter((f) => !written.has(f));
console.log(`${written.size} Dateien in ${OUT}`);
if (stale.length) console.log(`Nicht mehr erzeugt (in den Papierkorb verschieben):\n  ${stale.join("\n  ")}`);
