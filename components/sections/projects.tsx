"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { projects, socials, type Project } from "@/lib/portfolio-data";

const filters = ["All projects", "Web applications", "APIs & algorithms", "Testing & security"] as const;
type Filter = typeof filters[number];
const groups: Record<string, Filter> = {
  "Storefront": "Web applications", "Live API": "Web applications", "Reservation": "Web applications", "Full Stack": "Web applications",
  "Secure CRUD": "APIs & algorithms", "C Solver": "APIs & algorithms",
  "QA Flow": "Testing & security", "Traffic Analysis": "Testing & security"
};
const orderedProjects = [...projects.slice(-2).reverse(), ...projects.slice(0, -2)];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasDemo = project.demoHref !== "#contact";
  const hasRepo = project.codeHref !== socials[1].href;
  return (
    <Reveal className="project-reveal" delay={(index % 2) * 0.07}>
      <article className="project-card">
        <div className="project-image-wrap">
          <Image src={project.image} alt={`Project visual for ${project.title}`} fill sizes="(max-width: 680px) 92vw, (max-width: 1150px) 48vw, 520px" className="project-image" />
        </div>
        <div className="project-card-body">
          <p className="project-category">{project.metric}</p>
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <ul className="tag-list" aria-label="Technologies">
            {project.tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
          <div className="project-actions">
            <a href={project.codeHref} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />{hasRepo ? "Source code" : "GitHub profile"}<ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={project.demoHref} target={hasDemo && project.demoHref.startsWith("http") ? "_blank" : undefined} rel={hasDemo && project.demoHref.startsWith("http") ? "noopener noreferrer" : undefined}>
              {hasDemo ? "View demo" : "Ask about project"}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All projects");
  const displayed = filter === "All projects" ? orderedProjects : orderedProjects.filter(project => groups[project.metric] === filter);

  return (
    <section id="projects" className="section-shell content-section">
      <div className="section-top">
        <SectionHeader eyebrow="Portfolio" title="Selected work." description="A selection of full-stack applications, secure APIs, interactive experiences, and academic engineering projects." />
        <a className="text-link github-link" href={socials[1].href} target="_blank" rel="noopener noreferrer">Explore GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <p className="sr-only" role="status">{displayed.length} projects shown</p>
      <div className="project-grid">
        {displayed.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
      </div>
    </section>
  );
}
