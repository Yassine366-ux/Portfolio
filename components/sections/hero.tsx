"use client";

import { ArrowDown, ArrowDownToLine, ArrowUpRight, Mail } from "lucide-react";
import { GlowButton } from "@/components/ui/glow-button";
import { Reveal } from "@/components/ui/reveal";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@/lib/portfolio-data";
import { HeroRobot } from "@/components/robot/hero-robot";

export function Hero() {
  return (
    <section id="home" className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <Reveal eager>
          <p className="hero-intro">Hello, I&apos;m <strong>{profile.name}.</strong></p>
        </Reveal>
        <Reveal eager delay={0.1}>
          <h1 id="hero-title" aria-label="Full-stack developer.">
            <span className="hero-title-line" aria-hidden="true">Full-stack</span>
            <span className="hero-title-line hero-title-accent" aria-hidden="true">developer<span className="hero-cursor">.</span></span>
          </h1>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-summary">{profile.summary}</p>
        </Reveal>
        <Reveal eager delay={0.18} className="hero-actions">
          <GlowButton href="#contact" variant="glass"><Mail size={17} aria-hidden="true" /> Contact</GlowButton>
          <GlowButton href="#projects">Explore my work <ArrowUpRight size={18} aria-hidden="true" /></GlowButton>
          <GlowButton href={profile.cvHref} variant="glass" download><ArrowDownToLine size={18} aria-hidden="true" /> Download CV</GlowButton>
        </Reveal>
        <Reveal eager delay={0.25} className="hero-socials">
          <SocialLinks />
          <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={15} aria-hidden="true" /></a>
        </Reveal>
      </div>
      <HeroRobot />
      <a href="#availability" className="hero-scroll" aria-label="Scroll to availability"><ArrowDown size={16} aria-hidden="true" /></a>
    </section>
  );
}
