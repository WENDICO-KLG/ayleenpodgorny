import Link from "next/link";
import { BRAND, CONTACT_HREF, LINKEDIN, NAV, WENDICO } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={BRAND.monogrammWeiss} alt="" aria-hidden="true" width="45" height="48" loading="lazy" />
            <p>Mediamatik-Lehre. Social Media bei Wendico. Model. Zürich.</p>
            <Link href={CONTACT_HREF} className="btn btn--light">Kontakt</Link>
          </div>
          <nav aria-labelledby="footer-pages">
            <h2 id="footer-pages">Seiten</h2>
            <ul>
              <li><Link href="/">Start</Link></li>
              {NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2>Mehr</h2>
            <ul>
              <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn<span className="visually-hidden"> (öffnet in neuem Tab)</span></a></li>
              <li><a href={WENDICO} target="_blank" rel="noopener noreferrer">Wendico<span className="visually-hidden"> (öffnet in neuem Tab)</span></a></li>
            </ul>
          </div>
        </div>
      </div>
      <p className="footer-word" aria-hidden="true">Ayleen Podgorny</p>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Ayleen Podgorny, Zürich</span>
        <span>Powered and Designed by <a href={WENDICO} target="_blank" rel="noopener noreferrer">Wendico<span className="visually-hidden"> (öffnet in neuem Tab)</span></a></span>
      </div>
    </footer>
  );
}
