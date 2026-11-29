// Hero-Ebenen aus EINEM echten Studiofoto: Hintergrundfoto + deckungsgleicher Freisteller.
// Im Hero liegt: Hintergrund -> Riesentitel -> Freisteller (gleiche Grösse/Position), so verdeckt der Kopf die Buchstaben.
//
// Ausgaben (Master, werden von tools/build-images.mjs zu WebP/JPEG/PNG verarbeitet):
//   assets/images/hero/hero-tall-bg.jpg   + hero-tall-cut.png   Hochformat 2:3, Originalausschnitt (Mobile)
//   assets/images/hero/hero-wide-bg.jpg   + hero-wide-cut.png   Querformat 16:10 (Desktop). Das Hochformat-Foto steht
//        rechts der Mitte; links/rechts/oben wird der einfarbige Studio-Hintergrund (Hohlkehle) aus den Randpixeln
//        des Fotos fortgesetzt (kein KI-Inhalt, nur Farbverlauf + feines Korn).
//
// Ablauf:
//   swiftc -O tools/person-mask.swift -o /tmp/person-mask
//   /tmp/person-mask assets/images/originale/drive/studio-frontal-weisses-shirt_fe1f00cd.jpg /tmp/person-full.png
//   node tools/hero-cutout.mjs /tmp/person-full.png /tmp/person-clean.png --match
//   node tools/hero-layers.mjs assets/images/originale/drive/studio-frontal-weisses-shirt_fe1f00cd.jpg /tmp/person-clean.png
import { promises as fs } from "node:fs";
import sharp from "sharp";

const [, , photoPath, cutPath] = process.argv;
const OUT = "assets/images/hero";
await fs.mkdir(OUT, { recursive: true });

// --- Hochformat: Original 1:1 ---
const photo = sharp(photoPath).rotate();
const pm = await photo.metadata();
const PW = pm.width, PH = pm.height;
const cm = await sharp(cutPath).metadata();
if (cm.width !== PW || cm.height !== PH) throw new Error(`Freisteller ${cm.width}x${cm.height} != Foto ${PW}x${PH}`);
await sharp(photoPath).rotate().jpeg({ quality: 92, mozjpeg: true }).toFile(`${OUT}/hero-tall-bg.jpg`);
await fs.copyFile(cutPath, `${OUT}/hero-tall-cut.png`);
console.log(`hero-tall: ${PW}x${PH}`);

// --- Querformat 16:10 ---
const W = 3000, H = 1875;
const SCALE_H = 0.93; // Foto nimmt 93 % der Höhe ein (unten bündig) -> mehr Luft über dem Kopf für den Titel
const CENTER_X = 0.57; // Bildmitte des Fotos (rechts der Mitte, links bleibt Platz für Claim + Button)
const ph = Math.round(H * SCALE_H), pw = Math.round((ph * PW) / PH);
const left = Math.round(W * CENTER_X - pw / 2), top = H - ph;

const photoRaw = await sharp(photoPath).rotate().resize(pw, ph).removeAlpha().raw().toBuffer();
const cutRaw = await sharp(cutPath).resize(pw, ph).ensureAlpha().raw().toBuffer();

// Hintergrundfarbe je Zeile links/rechts aus Randstreifen (nur Pixel ohne Person), oben aus der obersten Zeile
const strip = Math.round(pw * 0.06);
const rowCol = (side) => {
  const cols = [];
  let last = null;
  for (let y = 0; y < ph; y++) {
    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < strip; i++) {
      const x = side === "l" ? i : pw - 1 - i;
      const o = y * pw + x;
      if (cutRaw[o * 4 + 3] > 10) continue;
      r += photoRaw[o * 3]; g += photoRaw[o * 3 + 1]; b += photoRaw[o * 3 + 2]; n++;
    }
    if (n > strip / 3) last = [r / n, g / n, b / n];
    cols.push(last);
  }
  // Lücken (Zeilen, in denen die Person bis an den Rand reicht) mit letztem gültigen Wert füllen
  let firstValid = cols.find(Boolean);
  for (let y = 0; y < ph; y++) cols[y] = cols[y] || (y ? cols[y - 1] : firstValid);
  // vertikal glätten
  const R = 120, sm = [];
  for (let y = 0; y < ph; y++) {
    let s = [0, 0, 0], n = 0;
    for (let k = Math.max(0, y - R); k <= Math.min(ph - 1, y + R); k++) { s[0] += cols[k][0]; s[1] += cols[k][1]; s[2] += cols[k][2]; n++; }
    sm.push(s.map((v) => v / n));
  }
  return sm;
};
const L = rowCol("l"), Rr = rowCol("r");

// Platte: horizontal zwischen linkem und rechtem Randwert interpolieren, nach aussen leicht abdunkeln (Vignette wie im Studio)
const plate = Buffer.alloc(W * H * 3);
let seed = 7;
const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
for (let y = 0; y < H; y++) {
  const py = Math.min(ph - 1, Math.max(0, y - top));
  const cl = L[py], cr = Rr[py];
  for (let x = 0; x < W; x++) {
    let t = (x - left) / pw; // 0 = linker Fotorand, 1 = rechter
    const tc = Math.min(1, Math.max(0, t));
    const out = t < 0 ? -t : t > 1 ? t - 1 : 0; // Abstand ausserhalb des Fotos (in Fotobreiten)
    const vig = 1 - Math.min(0.07, out * 0.045);
    const topFade = y < top ? 1 - ((top - y) / H) * 0.05 : 1;
    const noise = (rnd() + rnd() + rnd() - 1.5) * 3.2;
    for (let c = 0; c < 3; c++) {
      const v = (cl[c] * (1 - tc) + cr[c] * tc) * vig * topFade + noise;
      plate[(y * W + x) * 3 + c] = Math.max(0, Math.min(255, Math.round(v)));
    }
  }
}

// Foto mit weicher Kante (links/rechts/oben) auf die Platte legen; die Person selbst wird nie ausgeblendet
const feather = Math.round(pw * 0.22);
const blend = Buffer.from(plate);
for (let y = 0; y < ph; y++) {
  for (let x = 0; x < pw; x++) {
    const o = y * pw + x;
    const d = Math.min(x, pw - 1 - x, y);
    let a = Math.min(1, d / feather);
    a = a * a * (3 - 2 * a);
    a = Math.max(a, cutRaw[o * 4 + 3] / 255);
    const X = left + x, Y = top + y;
    if (X < 0 || X >= W) continue;
    const q = (Y * W + X) * 3;
    for (let c = 0; c < 3; c++) blend[q + c] = Math.round(photoRaw[o * 3 + c] * a + plate[q + c] * (1 - a));
  }
}
await sharp(blend, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 92, mozjpeg: true }).toFile(`${OUT}/hero-wide-bg.jpg`);

// Freisteller im identischen Rahmen
const cutResized = await sharp(cutPath).resize(pw, ph).png().toBuffer();
await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: cutResized, left, top }])
  .png({ compressionLevel: 9 })
  .toFile(`${OUT}/hero-wide-cut.png`);
console.log(`hero-wide: ${W}x${H}, Foto ${pw}x${ph} @ ${left},${top}`);
await fs.writeFile(
  `${OUT}/hero-layout.json`,
  JSON.stringify({ source: photoPath, wide: { w: W, h: H, photo: { left, top, w: pw, h: ph } }, tall: { w: PW, h: PH } }, null, 2),
);
