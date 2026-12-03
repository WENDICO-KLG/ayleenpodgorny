import Link from "next/link";
import { R, Mix } from "@/components/Type";
import { type FaqItem, parts, plain } from "@/lib/faq";
import { SITE_URL } from "@/lib/site";
import "./content.css";

// FAQ-Block: sichtbare Fragen (details/summary, ohne JS bedienbar) + FAQPage-JSON-LD aus denselben Daten.
export default function Faq({ id, path, items, kicker = "Häufige Fragen", title = "Kurz *beantwortet*", className = "bg-cream" }: { id: string; path: string; items: FaqItem[]; kicker?: string; title?: string; className?: string }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    url: `${SITE_URL}${path}`,
    inLanguage: "de-CH",
    isPartOf: { "@id": `${SITE_URL}${path}#webpage` },
    about: { "@id": `${SITE_URL}/#person` },
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
  };
  return (
    <section className={`faq section ${className}`} aria-labelledby={`${id}-title`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container faq-grid">
        <div className="sp-head">
          <R><span className="kicker">{kicker}</span></R>
          <R><Mix text={title} className="faq-title" /></R>
        </div>
        <div className="faq-list">
          {items.map((f, i) => (
            <details key={f.q} className="faq-item" open={i === 0}>
              <summary><h3 className="faq-q" id={`${id}-q${i + 1}`}>{f.q}</h3><span className="faq-icon" aria-hidden="true" /></summary>
              <p className="faq-a">
                {parts(f.a).map((p, j) => ("href" in p ? <Link key={j} href={p.href}>{p.text}</Link> : <span key={j}>{p.text}</span>))}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
