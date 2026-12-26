import { Award, Brain, Languages, Users, MapPin, GraduationCap } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/lib/portfolio-data";

const strengths = [
  { title: "Analytical mindset", description: "Comfortable modeling problems, comparing solutions, and building with structure.", icon: Brain },
  { title: "Team-ready", description: "Experience in clubs and group projects with clear communication and adaptability.", icon: Users },
  { title: "Language range", description: "Arabic native speaker with French B2 and English B2 professional communication.", icon: Languages },
  { title: "Rigorous execution", description: "A precise working style shaped by testing, QA reports, and technical internships.", icon: Award }
];

export function AboutSection() {
  return (
    <section id="about" className="section-shell content-section">
      <SectionHeader eyebrow="About" title="Engineering with intention." />
      <div className="about-grid">
        <Reveal className="about-copy">
          <p className="about-lead">I enjoy turning structured ideas into polished web experiences, secure APIs, and tested systems that feel fast and dependable.</p>
          <p>{profile.summary}</p>
          <div className="fact-list">
            <div><MapPin size={19} aria-hidden="true" /><span>Based in</span><strong>{profile.location}</strong></div>
            <div><GraduationCap size={19} aria-hidden="true" /><span>Speciality</span><strong>{profile.role}</strong></div>
            <div><Languages size={19} aria-hidden="true" /><span>Languages</span><strong>Arabic · French B2 · English B2</strong></div>
          </div>
          <div className="language-note"><span>TCF score</span><strong>430</strong></div>
        </Reveal>
        <div className="strength-grid">
          {strengths.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.05} className="strength-card">
              <Icon size={23} aria-hidden="true" /><h3>{title}</h3><p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
