"use client";

import { useEffect, useRef, useState } from "react";
import Img from "@/components/Img";
import type { ImgName } from "@/lib/site";
import "./cards.css";

export type Value = { title: string; text: string; img: ImgName; alt: string };

// «Was das Eis mich lehrt»: drei Riesenwörter leuchten beim Scrollen nacheinander auf,
// daneben blendet ein klebender Bildrahmen das passende Foto ein (Desktop).
// Mobile: Foto steht direkt beim Wort. Ohne Bewegung: alle Wörter gefüllt.
export default function ValueWords({ items }: { items: Value[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const words = Array.from(root.current?.querySelectorAll<HTMLElement>(".vw-item") ?? []);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    words.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="vw" data-own>
      <ol className="vw-list">
        {items.map((v, i) => (
          <li key={v.title} className={`vw-item${i === active ? " on" : ""}${i < active ? " past" : ""}`} data-i={i}>
            <span className="vw-num" aria-hidden="true">0{i + 1}</span>
            <h3 className="vw-word">{v.title}</h3>
            <p className="vw-text">{v.text}</p>
            <figure className="vw-inline"><Img name={v.img} alt={v.alt} sizes="(max-width: 899px) 70vw, 1px" /></figure>
          </li>
        ))}
      </ol>
      <div className="vw-stage" aria-hidden="true">
        <div className="vw-frame">
          {items.map((v, i) => (
            <figure key={v.title} className={`vw-shot${i === active ? " on" : ""}`}>
              <Img name={v.img} alt="" sizes="(max-width: 899px) 1px, 38vw" />
            </figure>
          ))}
          <span className="vw-count"><b>0{active + 1}</b> / 0{items.length}</span>
        </div>
      </div>
    </div>
  );
}
