"use client";

import { useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { GlowButton } from "@/components/ui/glow-button";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/lib/portfolio-data";

export function AvailabilitySection() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="availability" className="availability-section" aria-labelledby="availability-title">
      <Reveal className="section-shell availability-heading">
        <h2 id="availability-title">Open to opportunities<span>.</span></h2>
      </Reveal>
      <div className={`availability-stage ${paused ? "marquee-paused" : ""}`}>
        <div className="marquee-streams" aria-hidden="true">
          <div className="marquee-line"><div className="marquee-track"><span>FULL STACK · WEB DEVELOPMENT ·</span><span>FULL STACK · WEB DEVELOPMENT ·</span></div></div>
          <div className="marquee-line marquee-outline"><div className="marquee-track marquee-reverse"><span>SECURE APIs · SOFTWARE TESTING ·</span><span>SECURE APIs · SOFTWARE TESTING ·</span></div></div>
        </div>
        <Reveal className="opportunity-card">
          <div>
            <p className="opportunity-label"><span className="status-dot" /> Available for developer opportunities</p>
            <h3>Full-stack development</h3>
            <p>{profile.location} · {profile.role}</p>
          </div>
          <GlowButton href="#contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></GlowButton>
        </Reveal>
      </div>
      <div className="section-shell marquee-controls">
        <button className="marquee-control" type="button" aria-label={paused ? "Resume moving text" : "Pause moving text"} onClick={() => setPaused(value => !value)}>{paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}</button>
      </div>
    </section>
  );
}
