"use client";

import { useState } from "react";

const modes = [
  { id: "elastic", label: "Elastic", detail: "Responsive, tactile, human" },
  { id: "cinematic", label: "Cinematic", detail: "Measured, atmospheric, precise" },
  { id: "kinetic", label: "Kinetic", detail: "Fast, energetic, directional" },
] as const;

export function MotionLab() {
  const [mode, setMode] = useState<(typeof modes)[number]["id"]>("elastic");
  const active = modes.find((item) => item.id === mode)!;

  return (
    <section className="motion-lab" data-reveal>
      <div className="motion-lab-copy">
        <p>02 / Motion playground</p>
        <h2>Direct the<br />behavior.</h2>
        <p className="motion-lab-detail">Choose a motion language and watch the same system reinterpret timing, weight and energy.</p>
        <div className="mode-tabs" role="group" aria-label="Motion style">
          {modes.map((item) => <button key={item.id} className={mode === item.id ? "active" : ""} onClick={() => setMode(item.id)}>{item.label}</button>)}
        </div>
      </div>
      <div className={`motion-stage mode-${mode}`} aria-live="polite">
        <div className="stage-grid" aria-hidden="true" />
        <div className="motion-path" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="stage-status"><span>LIVE COMPOSITION</span><b>{active.label}</b><small>{active.detail}</small></div>
        <div className="stage-fps"><span>60</span><small>FPS</small></div>
      </div>
    </section>
  );
}
