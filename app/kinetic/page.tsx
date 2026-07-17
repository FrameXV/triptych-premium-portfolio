import type { Metadata } from "next";
import { Inquiry, SiteShell } from "../site-shell";
import { MotionLab } from "./motion-lab";

export const metadata: Metadata = { title: "Kinetic — Motion Intelligence", description: "An intelligent operating system for moving ideas." };

export default function Kinetic() {
  return <SiteShell active="kinetic"><main id="main">
    <section className="kin-hero">
      <div className="kin-meta"><span>Kinetic® Motion OS</span><span>Private beta / 2026</span></div>
      <div className="kin-orbit" aria-hidden="true"><i /><i /><i /><i /><b /></div>
      <p className="kin-kicker">Intelligence for every frame</p><h1>Motion<br />with <em>intent.</em></h1>
      <div className="kin-actions"><Inquiry label="Join private beta" /><a href="#system">Explore the system ↓</a></div>
      <div className="kin-proof"><span>32×</span><p>faster from prompt<br />to production</p></div>
    </section>
    <section className="kin-marquee" aria-label="Capabilities"><div>Direct · Generate · Choreograph · Render · Direct · Generate · Choreograph · Render ·</div></section>
    <section className="kin-system" id="system" data-reveal>
      <div className="kin-system-head"><p>01 / The system</p><h2>One intelligent canvas.<br />Every moving part.</h2></div>
      <div className="kin-bento">
        <article className="kin-card large"><div className="timeline"><i /><i /><i /><i /><b /></div><span>Natural direction</span><h3>Describe the feeling.<br />Kinetic builds the motion.</h3><p>Direct timing, energy and spatial rhythm in language that feels natural.</p></article>
        <article className="kin-card violet"><span>Live intelligence</span><strong>98.4%</strong><p>Motion consistency across scenes</p></article>
        <article className="kin-card dark"><div className="mini-orbit" /><span>Adaptive systems</span><h3>Every layer stays connected.</h3></article>
      </div>
    </section>
    <MotionLab />
    <section className="kin-showcase" data-reveal>
      <div className="showcase-orb" aria-hidden="true"><i /><i /><i /><b /></div>
      <p>03 / Generative choreography</p><h2>Every frame<br />knows <em>why.</em></h2>
      <div className="showcase-metrics"><div><strong>8.2ms</strong><span>response latency</span></div><div><strong>120+</strong><span>motion primitives</span></div><div><strong>4K</strong><span>real-time output</span></div></div>
    </section>
    <section className="kin-workflow" data-reveal><p>04 / Built for flow</p><div><span>01</span><h3>Bring the idea</h3><p>Text, boards, footage or a rough feeling.</p></div><div><span>02</span><h3>Shape the system</h3><p>Direct motion with intuitive controls.</p></div><div><span>03</span><h3>Ship every format</h3><p>One composition, ready everywhere.</p></div></section>
    <footer className="kin-footer"><p>Kinetic®</p><h2>Think.<br />Move.<br /><em>Repeat.</em></h2><Inquiry label="Enter the beta" /><small>Built for teams that refuse to stand still.</small></footer>
  </main></SiteShell>;
}
