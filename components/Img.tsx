import { preload } from "react-dom";
import images from "@/lib/images.json";
import { FOCUS, type ImgName } from "@/lib/site";

type Meta = { w: number; h: number; widths: number[]; alpha?: boolean };
const DATA = images as Record<string, Meta>;

// Responsives Bild: WebP in mehreren Breiten + JPEG/PNG-Fallback, Bildfokus aus lib/site.ts.
// sizes beschreibt die angezeigte Breite (Standard: volle Breite auf Mobile, halbe auf Desktop).
// priority = LCP-Bild (Seiten-Hero): eager + fetchpriority=high + <link rel=preload imagesrcset> im <head>
// (React hebt preload() in den Head, auch bei Server-Rendering). Sonst lazy + decoding=async.
// width/height kommen aus lib/images.json → Seitenverhältnis steht vor dem Laden fest (kein CLS).
export default function Img({
  name, alt, sizes = "(max-width: 800px) 100vw, 50vw", priority = false, className, style,
}: { name: ImgName; alt: string; sizes?: string; priority?: boolean; className?: string; style?: React.CSSProperties }) {
  const meta = DATA[name];
  const srcSet = meta.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");
  const fallback = meta.alpha ? `/img/${name}.png` : `/img/${name}.jpg`;
  if (priority) preload(`/img/${name}-${meta.widths[0]}.webp`, { as: "image", type: "image/webp", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });
  return (
    <picture>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img
        src={fallback}
        alt={alt}
        width={meta.w}
        height={meta.h}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
        style={{ objectPosition: FOCUS[name] ?? "50% 30%", ...style }}
      />
    </picture>
  );
}
