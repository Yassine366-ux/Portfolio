"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Braces, Database, Globe, Layers, Terminal } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { skills } from "@/lib/portfolio-data";

const categories = [
  { title: "Frontend", icon: Globe },
  { title: "Backend", icon: Layers },
  { title: "Database", icon: Database },
  { title: "Programming", icon: Terminal },
  { title: "Algorithms", icon: Braces }
];

export function SkillsSection() {
  const reduced = useReducedMotion();
  return (
    <section id="skills" className="section-shell content-section">
      <SectionHeader eyebrow="Technical skills" title="My development stack." description="A practical toolkit for designing, building, and validating software." />
      <div className="skills-grid">
        {categories.map(({ title, icon: Icon }, index) => (
          <Reveal key={title} delay={index * 0.06} className="skill-group">
            <h3><Icon size={21} aria-hidden="true" /> {title}</h3>
            {skills.filter(skill => skill.category === title).map(skill => (
              <div key={skill.name} className="skill-row">
                <div className="skill-label"><span>{skill.name}</span><span>{skill.level}%</span></div>
                <div className="skill-track" role="progressbar" aria-label={skill.name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.level}>
                  <motion.div initial={{ scaleX: 0.5 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.8, ease: "easeOut" }} className="skill-fill" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
