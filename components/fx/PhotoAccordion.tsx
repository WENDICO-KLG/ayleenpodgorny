"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/Arrows";
import Img from "@/components/Img";
import type { ImgName } from "@/lib/site";
import "./cards.css";

export type Stage = { kicker: string; title: string; text: string; href: string | null; img: ImgName; alt: string };

// Filmkids → Mikrofon → Bühne → Kamera: Fotopaneele nebeneinander, das aktive wächst
// (Maus darüber, Tastaturfokus oder Antippen). Mobile: untereinander, aktives Panel öffnet sich.
export default function PhotoAccordion({ items }: { items: Stage[] }) {
  const [active, setActive] = useState(0);
  return (
    <ol className="pa" data-own>
      {items.map((s, i) => {
        const on = i === active;
        return (
          <li key={s.title} className={`pa-panel${on ? " on" : ""}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}>
            <Img name={s.img} alt={s.alt} sizes="(max-width: 899px) 100vw, 55vw" className="pa-img" />
            <span className="pa-shade" aria-hidden="true" />
            <h3 className="pa-h"><button type="button" className="pa-toggle" aria-expanded={on} aria-controls={`pa-body-${i}`} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
              <span className="pa-num" aria-hidden="true">0{i + 1}</span>
              <span className="pa-kicker">{s.kicker}</span>
              <span className="pa-title">{s.title}</span>
            </button></h3>
            <div id={`pa-body-${i}`} className="pa-body" hidden={!on}>
              <p>{s.text}</p>
              {s.href && <Link href={s.href} className="pa-more">Mehr<span className="visually-hidden"> zu {s.title}</span> <ArrowRight /></Link>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
