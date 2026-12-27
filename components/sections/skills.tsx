"use client";
import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { TechnologyIcon } from "@/components/ui/technology-icon";
import { SectionHeader } from "@/components/ui/section-header";
import {
  categories,
  featured,
  type Skill,
  type SkillGroup,
} from "@/lib/skills";
import { brands } from "@/lib/technologies";

const filters = ["Featured", ...Object.keys(categories)];
function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.li
      initial={reduced ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduced ? 0 : 0.32,
        delay: reduced ? 0 : (index % 6) * 0.045,
      }}
    >
      <div
        className="tech-tile"
        title={skill.tip}
        style={
          {
            "--brand": brands[skill.name]?.[1] ?? "var(--accent)",
          } as CSSProperties
        }
      >
        <TechnologyIcon name={skill.name} />
        <span>{skill.name}</span>
      </div>
    </motion.li>
  );
}
function SkillGrid({ skills }: { skills: Skill[] }) {
  return (
    <ul className="tech-grid">
      {skills.map((skill, index) => (
        <SkillCard key={skill.name} skill={skill} index={index} />
      ))}
    </ul>
  );
}
function SkillPanel({ groups }: { groups: SkillGroup[] }) {
  const documented = groups
    .map((group) => ({
      ...group,
      skills: group.skills.filter((skill) => skill.documented),
    }))
    .filter((group) => group.skills.length);
  const topics = groups
    .map((group) => ({
      ...group,
      skills: group.skills.filter((skill) => !skill.documented),
    }))
    .filter((group) => group.skills.length);
  return (
    <>
      {documented.map((group) => (
        <div key={group.name} className="skill-subgroup">
          {documented.length > 1 && <h3>{group.name}</h3>}
          <SkillGrid skills={group.skills} />
        </div>
      ))}
      {topics.length > 0 && (
        <div className="explore-skills">
          <h3>Topics to explore</h3>
          <p>Areas of interest beyond my documented projects and coursework.</p>
          {topics.map((group) => (
            <details key={group.name} open={!documented.length || undefined}>
              <summary>
                {group.name}
                <ChevronDown size={16} aria-hidden="true" />
              </summary>
              <SkillGrid skills={group.skills} />
            </details>
          ))}
        </div>
      )}
    </>
  );
}
export function SkillsSection() {
  const [active, setActive] = useState(filters[0]);
  const reduced = useReducedMotion();
  return (
    <section id="skills" className="section-shell content-section">
      <SectionHeader eyebrow="Technical skills" title="My development stack." />
      <div
        className="tech-filters"
        role="group"
        aria-label="Filter technical skills"
      >
        {filters.map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={label === active}
            aria-controls="tech-panel"
            onClick={() => setActive(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <motion.div
        id="tech-panel"
        key={active}
        initial={reduced ? false : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.2 }}
      >
        <span role="status" className="sr-only">
          {active} skills
        </span>
        <SkillPanel
          groups={categories[active] ?? [{ name: active, skills: featured }]}
        />
      </motion.div>
    </section>
  );
}
