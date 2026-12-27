import { BriefcaseBusiness, GraduationCap, type LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { education, experience, type TimelineItem } from "@/lib/portfolio-data";

function TimelineList({ items, icon: Icon }: { items: TimelineItem[]; icon: LucideIcon }) {
  return (
    <div className="timeline-list">
      {items.map((item, index) => (
        <Reveal key={item.title} className="timeline-reveal" delay={index * 0.05}>
          <article className="timeline-item" data-current={item.period === "Present" || undefined}>
            <div className="timeline-period"><span className="timeline-icon"><Icon size={19} aria-hidden="true" /></span><span>{item.period}</span></div>
            <div className="timeline-content"><h3>{item.title}</h3><p className="organization">{item.organization}</p><p className="timeline-description">{item.description}</p>
              <ul className="tag-list" aria-label="Technologies and topics">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function ExperienceTimeline() {
  return (
    <>
      <section id="experience" className="section-shell content-section">
        <SectionHeader eyebrow="Experience" title="Learning by building." description="Professional internships in software development, from functional testing to full-stack product delivery." />
        <TimelineList items={experience} icon={BriefcaseBusiness} />
      </section>
      <section id="education" className="section-shell content-section">
        <SectionHeader eyebrow="Education" title="A foundation in engineering." />
        <TimelineList items={education} icon={GraduationCap} />
      </section>
    </>
  );
}
