"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { GlowButton } from "@/components/ui/glow-button";
import { Reveal } from "@/components/ui/reveal";
import { contactCards, profile, whatsappHref } from "@/lib/portfolio-data";

const icons: Record<(typeof contactCards)[number]["icon"], LucideIcon> = { mail: Mail, phone: Phone, linkedin: Linkedin, github: Github, whatsapp: MessageCircle };

export function ContactSection() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyEmail() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
    timer.current = setTimeout(() => setCopyStatus("idle"), 3000);
  }
  return (
    <section id="contact" className="section-shell content-section contact-section">
      <Reveal className="contact-panel">
        <div className="contact-copy">
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build<br />something<span className="accent-text">.</span></h2>
          <p>I&apos;m open to developer opportunities, new projects, and collaboration. Tell me what you have in mind.</p>
          <div className="contact-primary">
            <GlowButton href={`mailto:${profile.email}`}>Email me <ArrowUpRight size={17} aria-hidden="true" /></GlowButton>
            <GlowButton href={profile.cvHref} download variant="glass"><ArrowDownToLine size={17} aria-hidden="true" /> Download CV</GlowButton>
          </div>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-link">Contact on WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="contact-list">
          {contactCards.map(card => {
            const Icon = icons[card.icon];
            const external = card.href.startsWith("https://");
            return (
              <div key={card.label} className="contact-row">
                <a href={card.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                  <span className="contact-icon"><Icon size={20} aria-hidden="true" /></span>
                  <span className="contact-meta"><strong>{card.label}</strong><span>{card.value}</span></span>
                  <ArrowUpRight size={17} className="contact-arrow" aria-hidden="true" />
                </a>
                {card.icon === "mail" && <button type="button" className="copy-button" title="Copy email address" aria-label="Copy email address" onClick={copyEmail}>{copyStatus === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}</button>}
              </div>
            );
          })}
          <p className="copy-status" role="status">{copyStatus === "copied" ? "Email copied." : copyStatus === "failed" ? "Unable to copy automatically. Select the email address to copy it." : ""}</p>
        </div>
      </Reveal>
    </section>
  );
}
