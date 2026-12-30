"use client";

import { zabbix } from "@/lib/zabbix";
import { FeaturedProject } from "./featured-project";
import { restoDash, RestoDashDetails } from "./restodash";
import { ZabbixDetails } from "./zabbix";
import { TechnologyIcon } from "@/components/ui/technology-icon";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Plus, X } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { projects, socials, type Project } from "@/lib/portfolio-data";

const filters = ["All projects", "DevOps & Infrastructure", "Web applications", "APIs & algorithms", "Testing & security"] as const;
type Filter = typeof filters[number];
const groups: Record<string, Filter> = {
  [restoDash.metric]: "Web applications",
  [zabbix.metric]: "DevOps & Infrastructure",
  "Storefront": "Web applications", "Live API": "Web applications", "Reservation": "Web applications", "Full Stack": "Web applications",
  "Secure CRUD": "APIs & algorithms", "C Solver": "APIs & algorithms",
  "QA Flow": "Testing & security", "Traffic Analysis": "Testing & security"
};
const orderedProjects = [restoDash, zabbix, ...projects.slice(-2).reverse(), ...projects.slice(0, -2)];

function ProjectLinks({ project, onContact }: { project: Project; onContact?: () => void }) {
  if (!project.demoHref || !project.codeHref) return null;
  const hasDemo = project.demoHref !== "#contact";
  const hasRepo = project.codeHref !== socials[1].href;
  return (
    <div className="project-actions">
      <a href={project.codeHref} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />{hasRepo ? "Source code" : "GitHub profile"}<ArrowUpRight size={14} aria-hidden="true" /></a>
      <a href={project.demoHref} onClick={hasDemo ? undefined : onContact} target={hasDemo && project.demoHref.startsWith("http") ? "_blank" : undefined} rel={hasDemo && project.demoHref.startsWith("http") ? "noopener noreferrer" : undefined}>
        {hasDemo ? "View demo" : "Ask about project"}<ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </div>
  );
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = prevOverflow;
      previous?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog ref={dialogRef} className={project === zabbix || project === restoDash ? "project-dialog monitoring-dialog" : "project-dialog"} aria-labelledby="project-dialog-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <motion.div className="project-dialog-content" initial={reduced ? false : { opacity: 0, y: 22, scale: .97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: reduced ? 0 : .35, ease: [0.22, 1, 0.36, 1] }}>
        <header className="project-dialog-header">
          <div><p className="project-category">{project.metric}</p><h2 id="project-dialog-title">{project.title}</h2></div>
          <button ref={closeRef} type="button" className="dialog-close" onClick={onClose} aria-label="Close project details"><X size={21} aria-hidden="true" /></button>
        </header>
        <div className="project-dialog-body">
          {project === zabbix ? <ZabbixDetails /> : project === restoDash ? <>
            <RestoDashDetails />
            <ProjectLinks project={project} onContact={onClose} />
          </> : <>
          <div className="project-dialog-image"><Image src={project.image} alt={`Project visual for ${project.title}`} fill loading="eager" sizes="(max-width: 760px) 90vw, 660px" className="project-image" /></div>
          <h3>Overview</h3>
          <p className="project-description">{project.description}</p>
          <h3>Technology stack</h3>
          <ul className="tag-list" aria-label="Technologies">{project.tags.map(tag => <li key={tag} className="project-tech"><TechnologyIcon name={tag} size={18}/>{tag}</li>)}</ul>
          <ProjectLinks project={project} onContact={onClose} />
          </>}
        </div>
      </motion.div>
    </dialog>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  if (project === restoDash || project === zabbix) {
    const restaurant = project === restoDash;
    return (
      <FeaturedProject
        project={project}
        onOpen={onOpen}
        alt={restaurant ? "RestoDash floor plan showing table availability across four dining areas" : "Zabbix dashboard showing VM availability, resource usage and network traffic"}
        summary={restaurant ? project.description : "Monitoring two Ubuntu VMs on Hyper-V with passive agent checks and independent ICMP probes."}
      />
    );
  }
  return (
    <Reveal className="project-reveal" delay={(index % 2) * 0.07}>
      <article className="project-card">
        <button type="button" className="project-card-open" aria-haspopup="dialog" aria-label={`View details: ${project.title}`} onClick={onOpen}>
          <div className="project-image-wrap">
            <Image src={project.image} alt={`Project visual for ${project.title}`} fill sizes="(max-width: 680px) 92vw, (max-width: 1150px) 48vw, 520px" className="project-image" />
            <span className="project-image-label">View project <ArrowUpRight size={14} aria-hidden="true" /></span>
          </div>
          <div className="project-card-body">
            <div><h3>{project.title}</h3><p className="project-card-meta">{project.tags.map(tag => <span className="project-tech" key={tag}><TechnologyIcon name={tag} size={17}/>{tag}</span>)}</p></div>
            <span className="project-expand" aria-hidden="true"><Plus size={21} /></span>
          </div>
        </button>
      </article>
    </Reveal>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All projects");
  const [selected, setSelected] = useState<Project | null>(null);
  const displayed = filter === "All projects" ? orderedProjects : orderedProjects.filter(project => groups[project.metric] === filter);

  return (
    <section id="projects" className="section-shell content-section projects-section">
      <SectionHeader eyebrow="Portfolio" title="Selected projects." align="center" description="Full-stack applications, secure APIs and infrastructure monitoring projects." />
      <div className="project-filter-row">
        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <a className="text-link" href={socials[1].href} target="_blank" rel="noopener noreferrer">Explore GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <p className="sr-only" role="status">{displayed.length} projects shown</p>
      <div className="project-grid">
        {displayed.map((project, index) => <ProjectCard key={project.title} project={project} index={index} onOpen={() => setSelected(project)} />)}
      </div>
      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
