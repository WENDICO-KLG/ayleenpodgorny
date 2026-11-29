# Fotos – Ayleen Podgorny Website

**Regel: nur echte Fotos.** Keine KI-Bilder (ai-png/, ai-verworfen/, web-alt/, 08-editorial `ed-*` und die Beton-Textur sind raus).
KI/Vision nur als Werkzeug für Freisteller (Apple Vision, `tools/person-mask.swift`).
Alle Website-Bilder entstehen mit `node tools/build-images.mjs` in `public/img/` (WebP 640/1080/1800, Qualität 78, + JPEG-Fallback; Manifest `lib/images.json`).
Schlüssel in `lib/site.ts` → `IMG.<key>`; Bildfokus in `FOCUS`. Im Code: `<Img name={IMG.studioFrontal} … />`.

Quellen: `originale/drive/` = Kopie aus Google Drive `wendico/buchhaltung/Ayleen Podgorny` (Studio-Shooting + Handyfotos, Dateiname endet auf die Drive-ID bzw. IMG-Nummer).
Nicht übernommen: `99-privat-nicht-verwenden/`, `vsco-07-selfie-zimmer` (privat), `jimdo-04-unterwegs` (nur 360 px), `jimdo-02`/`IMG_0607 (1)` (Duplikate), `519a8a2e (1)` (Doppel-Export), Vertrag (docx/pdf).

## Hero (Startseite)

Foto: **`originale/drive/studio-frontal-weisses-shirt_fe1f00cd.jpg`** – frontal, weisses Shirt, grauer Studiohintergrund, Platz über dem Kopf.
Ebenen: Hintergrund → Riesentitel „AYLEEN PODGORNY“ → Freisteller (gleiche Grösse und Position), der Kopf überdeckt die Buchstaben.
Hintergrund und Freisteller haben **identische Pixelmasse**; einfach beide mit `position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:<gleich>` übereinanderlegen.

| Key (`IMG.`) | Datei(en) in `public/img/` | Format | Verwendung |
|---|---|---|---|
| `heroWideBg` | `hero-wide-bg-{640,1080,1600,2400}.webp`, `hero-wide-bg.jpg` | 3000×1875 (16:10) | Desktop-Hero Hintergrund. Person steht bei ~57 % (Platz links für Claim + Button), Kopf ab ~8 % Höhe. Studio-Hintergrund links/rechts/oben aus den Randfarben des Fotos fortgesetzt (Verlauf + Korn, kein KI-Inhalt). |
| `heroWideCut` | `hero-wide-cut-{640,1080,1600,2400}.webp` (Alpha), `hero-wide-cut.png` | 3000×1875 | Desktop-Hero Freisteller, deckungsgleich mit `heroWideBg` |
| `heroTallBg` | `hero-tall-bg-{640,1080,1600}.webp`, `hero-tall-bg.jpg` | 3413×5120 (2:3) | Mobile-Hero Hintergrund (Original-Ausschnitt) |
| `heroTallCut` (= `hero`) | `hero-tall-cut-{640,1080,1600}.webp` (Alpha), `hero-tall-cut.png` | 3413×5120 | Mobile-Hero Freisteller, deckungsgleich mit `heroTallBg` |

Master-Dateien: `assets/images/hero/` (+ `hero-layout.json` mit Position des Fotos im Querformat). Neu erzeugen: siehe Kopf von `tools/hero-layers.mjs`.
Geprüft: Freisteller über Hintergrund gelegt, mittlere Abweichung im Personenbereich 1.7 (wide) bzw. 0.5 (tall) von 255 → Kanten liegen exakt.

## Alle Fotos

| Key (`IMG.`) | Name in `public/img/` | Quelle | Motiv | Vorschlag Verwendung |
|---|---|---|---|---|
| `studioFrontal` | studio-frontal | drive/studio-frontal-weisses-shirt_fe1f00cd.jpg | frontal, weisses Shirt (Hero-Foto) | Über mich, Kontakt, Teaser |
| `studioKniend` | studio-kniend | drive/studio-kniend-schwarzes-top_1bc89a09.jpg | kniend, ganzer Körper, schwarzes Top | Model-Galerie, Portfolio |
| `studioSwHaende` | studio-sw-haende | drive/studio-sw-haende-kinn-hochformat_17fe2869.jpg | SW, Hände am Kinn, sehr schmal hoch | Model „Beauty“, Collage |
| `studioSwSitzend` | studio-sw-sitzend | drive/studio-sw-sitzend-laechelnd_3037ef9e.jpg | SW, sitzend, lächelnd | Model-PageHero, Collage |
| `studioHockerBlick` | studio-hocker-blick | drive/studio-hocker-blick-nach-oben_4170f3e3.jpg | auf Hocker, Blick nach oben | Model-Galerie |
| `studioSeitlich` | studio-seitlich | drive/studio-weisses-shirt-seitlich-lachend_519a8a2e.jpg | seitlich, lachend, weisses Shirt | Über mich (Timeline „Heute“) |
| `studioRoteLippen` | studio-rote-lippen | drive/studio-portrait-rote-lippen_609d9018.jpg | Portrait, rote Lippen | Model „Editorial“, Services |
| `studioCreolen` | studio-creolen | drive/studio-portrait-laechelnd-creolen_63061c0c.jpg | Portrait lächelnd, Creolen | Startseite Rolle „Model“ |
| `studioHocker` | studio-hocker | drive/studio-hocker-frontal_69c98c47.jpg | auf Hocker, frontal | Model-Galerie |
| `studioHandHaar` | studio-hand-haar | drive/studio-hand-im-haar-quer_6d85649f.jpg | Querformat, Hand im Haar | Quer-Banner, Split-Bild |
| `studioQuer` | studio-quer | drive/studio-portrait-quer-blick-seitlich_74903680.jpg | Querformat Portrait | OpenGraph-Bild, Model SplitReveal |
| `studioLiegend` | studio-liegend | drive/studio-liegend-quer_7c020a08.jpg | Querformat, liegend | Model-Galerie quer |
| `studioProfil` | studio-profil | drive/studio-profil-weisses-shirt_b028646b.jpg | Profil, weisses Shirt | Startseite Collage „Editorial“ |
| `studioHandKopf` | studio-hand-kopf | drive/studio-hand-auf-kopf_e62d8505.jpg | Hand auf Kopf, weisses Shirt | Model-Galerie |
| `studioHocke` | studio-hocke | drive/studio-hocke-weisses-shirt_ec1a845f.jpg | hockend (Pose wie Referenz) | Model-Seite, Collage „Studio“ |
| `studioSwPortrait` | studio-sw-portrait | drive/studio-sw-portrait-schwarzes-top_fd526034.jpg | SW-Portrait | Filmkids-PageHero |
| `studioHaendeKinn` | studio-haende-kinn | drive/studio-haende-kinn-farbig_IMG_0992.jpg | farbig, Hände am Kinn (1179 px) | kleine Kachel |
| `lowkeyHaende` | lowkey-haende | drive/lowkey-sw-haende-wange_IMG_5925.jpg | Low-Key SW quer | Filmkids-Galerie |
| `lowkeySchulter` | lowkey-schulter | drive/lowkey-sw-schulter_IMG_5932.jpg | Low-Key SW quer, dunkel | Hintergrund RoleDeck (statt Beton) |
| `lowkeyProfil` | lowkey-profil | drive/lowkey-sw-profil-blick-oben_IMG_5947.jpg | Low-Key SW Profil | Filmkids-Galerie |
| `lowkeyLocken` | lowkey-locken | drive/lowkey-sw-locken_IMG_7519.jpg | Low-Key SW, Locken | Startseite Collage „Content“ |
| `terrasse` | terrasse | drive/lifestyle-lachend-terrasse_IMG_0597.jpg | lachend auf Terrasse | Über mich, Lifestyle |
| `sonnenbrille` | sonnenbrille | drive/lifestyle-sonnenbrille-tuer_IMG_6969.jpg (HEIC→JPG) | Sonnenbrille vor Holztür | Rolle „Social Media“, StoryPhone |
| `abendPark` | abend-park | drive/lifestyle-abend-park_IMG_7303.jpg (HEIC→JPG) | abends im Park (dunkel) | Mood, optional |
| `bambus` | bambus | 01-portrait/portrait-bambus-lachend_IMG_0576.jpg | lachend vor Bambus | Über-mich-PageHero, Schema-Bild |
| `nachtFarbig` | nacht-farbig | 01-portrait/nacht-laterne-farbig_IMG_5247.jpg | Strassenlaterne, Farbe | Kontakt, Startseite |
| `nachtSw` | nacht-sw | 01-portrait/nacht-laterne-sw_IMG_9584.png | Strassenlaterne SW | Über mich |
| `nachtSwLachend` | nacht-sw-lachend | 01-portrait/nacht-laterne-sw-lachend_IMG_9585.png | Laterne SW lachend | Polaroid, Filmkids |
| `berge` | berge | 02-lifestyle/berge-fotografiert-mit-handy_IMG_5187.jpg | fotografiert Berge mit Handy | Social-Media-PageHero, Content |
| `kleiderstaender` | kleiderstaender | 02-lifestyle/jimdo-05-kleiderstaender-rueckenansicht.jpg | Rückenansicht Boutique | Lifestyle/Content |
| `meer` | meer | 06-mood/vsco-08-meer-steg.jpg | Meer, Steg (ohne Person) | Mood-Leiste |
| `palmen` | palmen | 06-mood/vsco-10-palmen-himmel.jpg | Palmen (ohne Person) | Mood-Leiste |
| `praesentation` | praesentation | 03-medien-arbeit/praesentation-am-laptop_IMG_0607.jpg (aufgehellt) | Präsentation am Rednerpult | Mediamatik, Über mich |
| `workshop` | workshop | 03-medien-arbeit/jimdo-07-social-media-workshop-vortrag.jpg | Workshop-Vortrag | Portfolio, Social Media |
| `srf` | srf | 03-medien-arbeit/jimdo-21-srf-kids-schreibend.png | SRF-Kids-Studio (639 px) | SRF Kids |
| `srfGruppe` | srf-gruppe | 03-medien-arbeit/jimdo-11-srf-kids-treppe-gruppe.png | SRF Kids, Gruppe auf Treppe | SRF Kids (Medien) |
| `srfRunde` | srf-runde | 03-medien-arbeit/jimdo-12-srf-kids-gespraechsrunde.png | SRF Kids Gesprächsrunde | SRF Kids (Medien) |
| `eisJubel` | eis-jubel | 04-eiskunstlauf/jimdo-15-zwei-laeuferinnen-medaillen.jpg | zwei Läuferinnen mit Medaillen | Eiskunstlauf-PageHero |
| `eisVier` | eis-vier | 04-eiskunstlauf/jimdo-19-vier-laeuferinnen.jpg | vier Läuferinnen | Eiskunstlauf, Timeline |
| `eisBewegung` | eis-bewegung | 04-eiskunstlauf/jimdo-20-laeuferinnen-in-bewegung.jpg | Kür in Bewegung | Eiskunstlauf-Galerie |
| `eisFormation` | eis-formation | 04-eiskunstlauf/jimdo-13-team-auf-eis-sw.jpg | Team SW | ZoomLines, Ghost-BG |
| `eisTeam` | eis-team | 04-eiskunstlauf/jimdo-18-team-auf-eis.jpg | Team in Kostümen | Eiskunstlauf-Galerie |
| `eisBande` | eis-bande | 04-eiskunstlauf/jimdo-16-team-hinter-bande.jpg | Team auf Podest | Eiskunstlauf (neu) |
| `eisPokal` | eis-pokal | 04-eiskunstlauf/jimdo-17-pokal-medaillen.jpg | Pokal | Eiskunstlauf-Galerie |
| `eisMedaillen` | eis-medaillen | 04-eiskunstlauf/jimdo-06-medaillen-haende.jpg | Hände mit Medaillen | Eiskunstlauf-Galerie |
| `eisReise` | eis-reise | 04-eiskunstlauf/jimdo-14-team-kathedrale.jpg | Team in Kathedrale | Eiskunstlauf-Galerie |
| `makeItClick` | make-it-click | 05-grafiken/jimdo-09-make-it-click-workshop.png | eigene Grafik | Portfolio |
| `visitenkarte` | visitenkarte | 05-grafiken/jimdo-08-visitenkarte-monogramm.png | eigene Visitenkarte | Portfolio |
| `bingo` | bingo | 05-grafiken/jimdo-10-kennenlern-bingo-swisscom.png | eigene Spielkarte | Portfolio |

Weitere echte Fotos in `originale/drive/` (nicht gebaut, bei Bedarf in `tools/build-images.mjs` ergänzen): `studio-liegend-quer-2_acd0c144.jpg` (fast gleich wie studio-liegend).
Weitere echte Originale ohne Build: `jimdo-01-portrait-bambus` (Querformat von bambus), `jimdo-02-praesentation` (Duplikat), `jimdo-03-ausstellung-zu-zweit`, `vsco-05-boutique`, `vsco-02/03/06/11/13` (Mood).
Ältere Freisteller aus echten Fotos: `freigestellt/jimdo-*.png`, `freigestellt/hero-portrait.png` (bambus). Freisteller in `freigestellt/01-…05-*/` stammen aus KI-PNGs → nicht verwenden.

## Ersetzte KI-Bilder (Stand Redesign)

| entfernt | ersetzt durch |
|---|---|
| ed-kamera | berge (Social Media Hero), sonnenbrille (Rolle Social Media, StoryPhone), lowkey-profil (Filmkids), studio-hand-kopf (Model), lowkey-locken (Collage) |
| ed-kinn | studio-rote-lippen (Model, Services), lowkey-haende (Filmkids), studio-profil (Collage), studio-seitlich (Über mich) |
| ed-blazer | studio-sw-sitzend (Model-Hero, Collage), studio-creolen (Rolle Model) |
| ed-close | studio-sw-portrait (Filmkids-Hero), studio-sw-haende (Model, Collage) |
| ed-sitzend | studio-kniend (Model-Galerie), studio-hocke (Model, Collage) |
| ed-wide | studio-quer (OpenGraph, Model SplitReveal) |
| beton (Textur) | lowkey-schulter (RoleDeck-Hintergrund) |
| hero-portrait | hero-tall-cut / hero-wide-* (neues Hero) |
