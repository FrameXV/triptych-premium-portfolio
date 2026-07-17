"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ShellProps = { active: "aurelis" | "kinetic" | "atelier"; children: React.ReactNode };

export function SiteShell({ active, children }: ShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.14 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      observer.disconnect();
    };
  }, []);
  return (
    <div className={`site-page ${active}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-switcher">
        <Link href="/" className="switcher-home" aria-label="Back to collection">T/26</Link>
        <nav aria-label="Collection navigation">
          <Link className={active === "aurelis" ? "active" : ""} href="/aurelis">01 Aurelis</Link>
          <Link className={active === "kinetic" ? "active" : ""} href="/kinetic">02 Kinetic</Link>
          <Link className={active === "atelier" ? "active" : ""} href="/atelier">03 Atelier</Link>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle collection menu">{menuOpen ? "Close" : "Menu"}</button>
      </header>
      {menuOpen && <nav className="mobile-menu" aria-label="Mobile collection navigation">
        <Link href="/aurelis" onClick={() => setMenuOpen(false)}>01 <span>Aurelis</span></Link>
        <Link href="/kinetic" onClick={() => setMenuOpen(false)}>02 <span>Kinetic</span></Link>
        <Link href="/atelier" onClick={() => setMenuOpen(false)}>03 <span>Atelier NØ3</span></Link>
        <Link href="/" onClick={() => setMenuOpen(false)}>← <span>Collection</span></Link>
      </nav>}
      {children}
    </div>
  );
}

export function Inquiry({ label, tone = "dark" }: { label: string; tone?: "dark" | "light" }) {
  const [open, setOpen] = useState(false);
  return <>
    <button className={`primary-cta ${tone}`} onClick={() => setOpen(true)}>{label}<span>↗</span></button>
    {open && <div className="modal-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
      <section className="inquiry-modal" role="dialog" aria-modal="true" aria-labelledby="inquiry-title" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setOpen(false)} aria-label="Close inquiry">Close</button>
        <p className="eyebrow">Begin a conversation</p><h2 id="inquiry-title">Tell us what<br />you have in mind.</h2>
        <form onSubmit={(e) => { e.preventDefault(); setOpen(false); }}>
          <label>Name<input required name="name" autoComplete="name" /></label>
          <label>Email<input required name="email" type="email" autoComplete="email" /></label>
          <label>Message<textarea required name="message" rows={3} /></label>
          <button type="submit">Send inquiry ↗</button>
        </form>
      </section>
    </div>}
  </>;
}
