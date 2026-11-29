"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONTACT_HREF, NAV as SITE_NAV } from "@/lib/site";

// Linkliste ohne Kontakt: Kontakt steht direkt danach als Button (Desktop) bzw. im Menüfuss (Mobile).
const NAV = SITE_NAV.filter((n) => n.href !== CONTACT_HREF);

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  // Ganz oben auf der Startseite liegt der Header transparent auf dem weinroten Hero-Rand
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  const over = pathname === "/" && atTop && !open;

  // Mobile-Menü: Scroll sperren, Escape schliesst, Fokus bleibt im Menü (Toggle + Links)
  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    const lenis = (window as Window & { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (open) lenis?.stop(); else lenis?.start();
    if (!open) return;
    const items = () => [toggle.current, ...Array.from(menu.current?.querySelectorAll<HTMLElement>("a") ?? [])].filter(Boolean) as HTMLElement[];
    const first = menu.current?.querySelector<HTMLElement>("a");
    const t = window.setTimeout(() => first?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); return; }
      if (e.key !== "Tab") return;
      const list = items();
      const i = list.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); list[list.length - 1].focus(); }
      else if (!e.shiftKey && i === list.length - 1) { e.preventDefault(); list[0].focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", onKey); document.body.classList.remove("nav-open"); lenis?.start(); };
  }, [open]);

  const active = (href: string) => (pathname === href || pathname + "/" === href ? "page" : undefined);

  return (
    <>
      <header className={`site-header${over ? " is-over" : ""}${open ? " is-open" : ""}`}>
        <div className="container">
          <Link href="/" className="wordmark" aria-label="Ayleen Podgorny – Startseite">Ayleen Podgorny</Link>
          <nav className="nav" aria-label="Hauptnavigation">
            <ul>{NAV.map((n) => <li key={n.href}><Link href={n.href} aria-current={active(n.href)}>{n.label}</Link></li>)}</ul>
          </nav>
          <Link href={CONTACT_HREF} className="btn header-cta" aria-current={active(CONTACT_HREF)}>Kontakt</Link>
          <button ref={toggle} type="button" className="nav-toggle" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Menü schliessen" : "Menü öffnen"} onClick={() => setOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>
      </header>
      <nav ref={menu} id="mobile-nav" className="mobile-nav" data-open={open} aria-label="Mobile Navigation" inert={!open}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.href} style={{ "--i": i } as React.CSSProperties}>
              <Link href={n.href} aria-current={active(n.href)} onClick={() => setOpen(false)}>{n.label}</Link>
            </li>
          ))}
        </ul>
        <div className="mobile-nav-foot" style={{ "--i": NAV.length } as React.CSSProperties}>
          <Link href={CONTACT_HREF} className="btn" aria-current={active(CONTACT_HREF)} onClick={() => setOpen(false)}>Kontakt</Link>
          <span className="kicker">Zürich, Schweiz</span>
        </div>
      </nav>
    </>
  );
}
