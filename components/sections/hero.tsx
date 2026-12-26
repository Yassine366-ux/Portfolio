"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownToLine, ArrowUpRight, MapPin } from "lucide-react";
import { GlowButton } from "@/components/ui/glow-button";
import { Reveal } from "@/components/ui/reveal";
import { SocialLinks } from "@/components/ui/social-links";
import { heroRoles, profile } from "@/lib/portfolio-data";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setInterval(() => setRoleIndex(i => (i + 1) % heroRoles.length), 4200);
    return () => window.clearInterval(timer);
  }, [reduced, paused]);

  return (
    <section id="home" className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <Reveal eager>
          <div className="availability"><span className="status-dot" />Available for developer opportunities</div>
          <p className="hero-intro">Hello, I&apos;m <strong>{profile.name}.</strong></p>
        </Reveal>
        <Reveal eager delay={0.1}>
          <h1 id="hero-title">Full-stack<br /><span>developer<span className="accent-text">.</span></span></h1>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-summary">{profile.summary}</p>
        </Reveal>
        <Reveal eager delay={0.18} className="hero-actions">
          <GlowButton href="#projects">Explore my work <ArrowUpRight size={18} aria-hidden="true" /></GlowButton>
          <GlowButton href={profile.cvHref} variant="glass" download><ArrowDownToLine size={18} aria-hidden="true" /> Download CV</GlowButton>
        </Reveal>
        <Reveal eager delay={0.25} className="hero-socials">
          <SocialLinks />
          <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={15} aria-hidden="true" /></a>
        </Reveal>
      </div>
      <Reveal className="hero-visual" eager delay={0.16}>
        <div className="portrait-card">
          <div className="portrait-image">
            <Image src="/assets/profile-orbit.svg" alt="Yassine Azouanat — original developer profile illustration" width={1200} height={1200} priority sizes="(max-width: 760px) 90vw, 420px" />
          </div>
          <div className="portrait-caption">
            <div><strong>{profile.name}</strong><span>{profile.role}</span></div>
            <span className="portrait-location"><MapPin size={15} aria-hidden="true" />{profile.location}</span>
          </div>
        </div>
        <div className="role-line">
          <span className="role-prompt" aria-hidden="true">~/</span>
          <span className="sr-only">{heroRoles.join(", ")}</span>
          <div className="rotating-role" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={heroRoles[reduced ? 0 : roleIndex]} initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: reduced ? 0 : 0.22 }}>
                {heroRoles[reduced ? 0 : roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
          <button className="role-pause" type="button" aria-label={paused ? "Resume role animation" : "Pause role animation"} onClick={() => setPaused(v => !v)}>{paused ? "Play" : "Pause"}</button>
        </div>
      </Reveal>
      <a href="#about" className="hero-scroll" aria-label="Scroll to about"><ArrowDown size={16} aria-hidden="true" /></a>
    </section>
  );
}
