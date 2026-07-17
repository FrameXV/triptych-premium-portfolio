import type { Metadata } from "next";
import { Inquiry, SiteShell } from "../site-shell";

export const metadata: Metadata = { title: "Atelier NØ3 — Form After Form", description: "A digital exhibition exploring matter, memory and motion." };
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Atelier() {
  return <SiteShell active="atelier"><main id="main">
    <section className="atl-hero">
      <div className="atl-meta"><span>Atelier NØ3</span><span>Digital exhibition · 01—04</span></div>
      <p className="atl-kicker">An inquiry into matter, memory & motion</p><h1>Form<br /><em>after</em> form.</h1>
      <div className="atl-sculpture" aria-label="Abstract bronze digital sculpture"><i /><i /><i /></div><div className="atl-scroll">Scroll to enter <span>↓</span></div>
    </section>
    <section className="atl-statement" data-reveal><p>01 / Manifesto</p><h2>The body remembers what the material forgets.</h2><div><span>We work at the edge of sculpture and simulation—where weight becomes light, bronze begins to breathe, and a gesture can live forever.</span><b>Curated by NØ3<br />2026, Berlin</b></div></section>
    <section className="atl-feature" data-reveal><img src={`${basePath}/images/atelier-bronze.webp`} alt="Fragmented bronze figure dissolving into liquid-metal ribbons" /><div><p>Featured work / 001</p><h2>Tension,<br /><em>held.</em></h2><span>Cast bronze, procedural metal study and spatial sound. The work holds a body at the exact moment structure gives way to motion.</span><dl><div><dt>Material</dt><dd>Bronze / Signal</dd></div><div><dt>Duration</dt><dd>14 min loop</dd></div><div><dt>Edition</dt><dd>1 of 3</dd></div></dl></div></section>
    <section className="atl-gallery" aria-label="Selected works" data-reveal>
      <article className="atl-work work-a"><span>002 / Bronze</span><img className="work-form" src={`${basePath}/images/atelier-bronze.webp`} alt="Bronze sculpture in a dark gallery" loading="lazy" /><h3>Memory vessel</h3><p>A study in weight and resistance</p></article>
      <article className="atl-work work-b"><span>003 / Signal</span><img className="work-form" src={`${basePath}/images/atelier-signal.webp`} alt="Glass and chrome sculpture illuminated by violet light" loading="lazy" /><h3>Soft monument</h3><p>Real-time generative matter</p></article>
      <article className="atl-work work-c"><span>004 / Memory</span><div className="work-form"><i /><i /></div><h3>Afterimage</h3><p>Light, captured in a body</p></article>
    </section>
    <section className="atl-chapters" data-reveal><p>02 / Four rooms</p><div className="chapter-track"><article><span>I</span><h3>Weight</h3><p>Where matter begins and gravity writes the first line.</p></article><article><span>II</span><h3>Fracture</h3><p>The body interrupted, multiplied and remembered.</p></article><article><span>III</span><h3>Signal</h3><p>Gesture translated into light, sound and duration.</p></article><article><span>IV</span><h3>Afterform</h3><p>What remains when the object has disappeared.</p></article></div></section>
    <section className="atl-signal-feature" data-reveal><div><p>Work / 007</p><h2>A gesture becomes<br />an environment.</h2><p>Soft Monument reads the room in real time. Its violet signal bends with every movement, turning the visitor from observer into material.</p></div><img src={`${basePath}/images/atelier-signal.webp`} alt="Translucent sculptural gesture floating in a brutalist gallery" loading="lazy" /></section>
    <section className="atl-index" data-reveal><p>03 / Exhibition index</p><div><span>01</span><h3>Material memory</h3><b>12 works</b></div><div><span>02</span><h3>Bodies in signal</h3><b>08 works</b></div><div><span>03</span><h3>Liquid archive</h3><b>06 works</b></div></section>
    <footer className="atl-footer"><p>Atelier NØ3 · Berlin</p><h2>Visit the exhibition.<br /><em>Leave with a question.</em></h2><Inquiry label="Reserve a private view" tone="light" /><small>Open Thursday—Sunday · 11:00—19:00</small></footer>
  </main></SiteShell>;
}
