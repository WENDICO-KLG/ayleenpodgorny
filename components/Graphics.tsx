import { R } from "@/components/Type";

// Balkendiagramm (Werte aus Ayleens Workshop-Umfrage), animiert beim Einblenden
export function BarChart({ title, sub, data, total }: { title: string; sub: string; data: { label: string; value: number }[]; total: number }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <R as="figure" className="chart" style={{ margin: 0 }}>
      <figcaption>
        <p className="chart-title">{title}</p>
        <p className="chart-sub">{sub}</p>
      </figcaption>
      <div className="bars" role="list">
        {data.map((d, i) => (
          <div key={d.label} className={`bar${d.value === max ? " bar--top" : ""}`} role="listitem">
            <span className="bar-label">{d.label}</span>
            <span className="bar-track" aria-hidden="true">
              <span className="bar-fill" style={{ ["--v" as string]: d.value / total, ["--d" as string]: `${0.15 + i * 0.1}s` }} />
            </span>
            <span className="bar-val">{d.value} · {((d.value / total) * 100).toFixed(1).replace(".", ",")} %</span>
          </div>
        ))}
      </div>
    </R>
  );
}

// Wellenform für Podcast-Karten (deterministisch aus einem Startwert)
export function Wave({ seed = 1, bars = 42 }: { seed?: number; bars?: number }) {
  let s = seed * 9301 + 49297;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  return (
    <div className="wave" aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => {
        const env = Math.sin((i / bars) * Math.PI) * 0.6 + 0.4;
        return <i key={i} style={{ height: `${Math.max(12, Math.round(env * (0.35 + rnd() * 0.65) * 100))}%`, ["--i" as string]: i }} />;
      })}
    </div>
  );
}
