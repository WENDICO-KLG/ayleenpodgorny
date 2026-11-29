"use client";

import { useRef, useState } from "react";
import Img from "@/components/Img";
import type { ImgName } from "@/lib/site";
import "./cards.css";

export type TeamResults = { team: string; short: string; items: { what: string; place: string }[] };

// Teamresultate als Anzeigetafel: Team per Tab wählen, Platzierungen als grosse Ziffern.
// Tabs nach WAI-ARIA (Pfeiltasten wechseln). Daneben ein echtes Foto (Medaillen).
export default function Scoreboard({ teams, img, alt }: { teams: TeamResults[]; img: ImgName; alt: string }) {
  const [tab, setTab] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (tab + d + teams.length) % teams.length;
    setTab(n);
    btns.current[n]?.focus();
  };
  return (
    <div className="sb" data-own>
      <figure className="sb-photo"><Img name={img} alt={alt} sizes="(max-width: 899px) calc(100vw - 2.5rem), 30vw" /></figure>
      <div className="sb-board">
        <div className="sb-tabs" role="tablist" aria-label="Team wählen" onKeyDown={onKey}>
          {teams.map((x, i) => (
            <button key={x.team} ref={(el) => { btns.current[i] = el; }} type="button" role="tab" id={`sb-tab-${i}`} aria-selected={i === tab} aria-controls={`sb-panel-${i}`} tabIndex={i === tab ? 0 : -1} className="sb-tab" onClick={() => setTab(i)}>
              {x.short}
            </button>
          ))}
          <span className="sb-ind" style={{ ["--x" as string]: tab, ["--n" as string]: teams.length }} aria-hidden="true" />
        </div>
        {teams.map((x, k) => (
          <div key={x.team} id={`sb-panel-${k}`} role="tabpanel" aria-labelledby={`sb-tab-${k}`} className="sb-panel" hidden={k !== tab}>
            <h3 className="sb-team">{x.team}</h3>
            <ol className="sb-rows">
              {x.items.map((it, i) => (
                <li key={it.what} className="sb-row" style={{ ["--i" as string]: i }}>
                  <strong className="sb-place"><span className="visually-hidden">Platz </span>{it.place}</strong>
                  <span className="sb-what">{it.what}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
