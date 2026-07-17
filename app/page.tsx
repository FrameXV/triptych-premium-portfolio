import Link from "next/link";

export default function Home() {
  return (
    <main className="collection">
      <header className="collection-nav">
        <Link href="/" className="wordmark">TRIPTYCH<span>/26</span></Link>
        <p>Three premium digital worlds</p>
        <a href="#collection" className="round-link" aria-label="View collection">↓</a>
      </header>
      <section className="collection-hero">
        <p className="eyebrow">Curated digital collection · Vol. 01</p>
        <h1>Three ideas.<br /><em>Three atmospheres.</em></h1>
        <div className="collection-intro"><p>Built from editorial precision, cinematic motion and sculptural depth.</p><span>Scroll to enter</span></div>
      </section>
      <section className="project-grid" id="collection">
        <Link href="/aurelis" className="project-card project-aurelis">
          <span className="project-index">01 / Retreat</span><div className="project-art art-aurelis" aria-hidden="true"><i /><i /><i /></div>
          <div className="project-copy"><h2>Aurelis</h2><p>Private alpine retreat</p><b>Enter world ↗</b></div>
        </Link>
        <Link href="/kinetic" className="project-card project-kinetic">
          <span className="project-index">02 / Intelligence</span><div className="project-art art-kinetic" aria-hidden="true"><i /><i /><i /></div>
          <div className="project-copy"><h2>Kinetic</h2><p>Motion intelligence platform</p><b>Enter world ↗</b></div>
        </Link>
        <Link href="/atelier" className="project-card project-atelier">
          <span className="project-index">03 / Exhibition</span><div className="project-art art-atelier" aria-hidden="true"><i /><i /><i /></div>
          <div className="project-copy"><h2>Atelier NØ3</h2><p>Digital sculpture archive</p><b>Enter world ↗</b></div>
        </Link>
      </section>
      <footer className="collection-footer"><p>Concept collection · 2026</p><p>Designed for the curious</p></footer>
    </main>
  );
}
