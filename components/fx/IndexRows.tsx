"use client";

import { useEffect, useRef, useState } from "react";
import "./cards.css";

export type Row = { title: string; text: string };

// Grosse Register-Zeilen über die ganze Breite: Die Zeile unter dem Mauszeiger
// (Touch: die Zeile in der Bildschirmmitte) füllt sich bordeaux, das Wort kippt kursiv.
export default function IndexRows({ items }: { items: Row[] }) {
  const root = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);
  const hovering = useRef(false);

  useEffect(() => {
    const rows = Array.from(root.current?.querySelectorAll<HTMLElement>(".ir-row") ?? []);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting && !hovering.current) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={root} className="ir" data-own onPointerLeave={() => { hovering.current = false; }}>
      {items.map((r, i) => (
        <li
          key={r.title}
          data-i={i}
          className={`ir-row${i === active ? " on" : ""}`}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") { hovering.current = true; setActive(i); } }}
        >
          <span className="ir-num" aria-hidden="true">0{i + 1}</span>
          <h3 className="ir-word">{r.title}</h3>
          <p className="ir-text">{r.text}</p>
        </li>
      ))}
    </ol>
  );
}
