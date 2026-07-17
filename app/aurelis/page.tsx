import type { Metadata } from "next";
import { Inquiry, SiteShell } from "../site-shell";

export const metadata: Metadata = { title: "Aurelis — Private Alpine Retreat", description: "A private sanctuary suspended between snow, stone and sky." };
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Aurelis() {
  return <SiteShell active="aurelis"><main id="main">
    <section className="aur-hero">
      <div className="aur-nav"><span>Aurelis / Dolomites</span><span>46°32&apos;N · 11°50&apos;E</span></div>
      <img className="aur-hero-image" src={`${basePath}/images/aurelis-hero.webp`} alt="Aurelis retreat set into the snow-covered Dolomites at dusk" />
      <div className="aur-hero-shade" aria-hidden="true" />
      <div className="aur-title"><p>Private alpine residence</p><h1>Above the<br /><em>ordinary.</em></h1></div>
      <div className="aur-booking"><p>Winter residency · 7 nights</p><Inquiry label="Request a stay" tone="light" /></div>
    </section>
    <section className="aur-manifesto" data-reveal>
      <p className="section-no">01 / The residence</p><h2>A place where silence has texture and time moves at the pace of light.</h2>
      <div className="aur-manifesto-copy"><p>Carved into the Dolomites and composed around the horizon, Aurelis is a five-suite private retreat for those who seek less noise, more meaning.</p><span>Open December — April</span></div>
    </section>
    <section className="aur-rooms" data-reveal>
      <article><span>01</span><img className="room-art" src={`${basePath}/images/aurelis-suite.webp`} alt="Horizon Suite with fireplace and a sunrise view over the Dolomites" loading="lazy" /><h3>The Horizon Suite</h3><p>Floor-to-sky views · Private onsen · 92 m²</p></article>
      <article><span>02</span><img className="room-art" src={`${basePath}/images/aurelis-onsen.webp`} alt="Private open-air thermal pool during snowfall" loading="lazy" /><h3>The Stone Onsen</h3><p>Thermal water · Night bathing · Valley view</p></article>
    </section>
    <section className="aur-visual-story" data-reveal>
      <div className="aur-story-image"><img src={`${basePath}/images/aurelis-onsen.webp`} alt="Steam rising from the Aurelis thermal pool at blue hour" loading="lazy" /><span>Thermal ritual / 18:40</span></div>
      <div className="aur-story-copy"><p className="section-no">02 / A day above</p><h2>From first light<br />to the last ember.</h2><p>Every stay follows the mountain rather than the clock. Dawn arrives on skis. Afternoons dissolve into mineral water. Dinner begins only when the fire is ready.</p><div><span>06:10</span><b>First tracks</b></div><div><span>16:30</span><b>Stone & steam</b></div><div><span>20:15</span><b>Seven-course fire menu</b></div></div>
    </section>
    <section className="aur-rituals" data-reveal><p className="section-no">03 / Daily rituals</p><div className="ritual-list"><span>First tracks at dawn</span><span>Fire-led tasting menu</span><span>Open-air thermal bathing</span><span>Night-sky observatory</span></div></section>
    <section className="aur-panorama" data-reveal><img src={`${basePath}/images/aurelis-hero.webp`} alt="The remote Aurelis residence overlooking a winter valley" loading="lazy" /><div><span>One residence</span><span>Five suites</span><span>Fourteen guests</span><span>Absolute privacy</span></div></section>
    <footer className="aur-footer"><p>Aurelis</p><h2>Come for the altitude.<br /><em>Stay for the stillness.</em></h2><Inquiry label="Plan your residency" tone="light" /><small>Dolomites, Italy · Private by design</small></footer>
  </main></SiteShell>;
}
