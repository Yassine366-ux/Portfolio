"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { TechnologyIcon } from "@/components/ui/technology-icon";
import type { Project } from "@/lib/portfolio-data";
import "./zabbix.css";

export function Stack({ tags }: { tags: string[] }) {
  return (
    <ul className="tag-list monitoring-stack" aria-label="Technologies">
      {tags.map((tag) => (
        <li key={tag} className="project-tech">
          <TechnologyIcon name={tag} size={18} />
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function FeaturedProject({ project, alt, summary, onOpen }: {
  project: Project; alt: string; summary: string; onOpen: () => void;
}) {
  return (
    <Reveal className="project-reveal monitoring-feature">
      <article className="project-card">
        <button
          className="project-card-open"
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          aria-label={"View details: " + project.title}
        >
          <div className="project-image-wrap" style={project.accent ? { background: project.accent } : undefined}>
            <Image
              src={project.image}
              fill
              unoptimized
              className="project-image"
              alt={alt}
            />
          </div>
          <div className="monitoring-copy">
            <p className="project-category">{project.metric}</p>
            <h3>{project.title}</h3>
            <p className="project-description">
              {summary}
            </p>
            <Stack tags={project.tags} />
            <span className="monitoring-cta">
              View project <ArrowUpRight size={16} />
            </span>
          </div>
        </button>
      </article>
    </Reveal>
  );
}

type Slide = { src: string; title: string; caption: string };

export function useProjectGallery(slides: Slide[], count = slides.length) {
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = slides[index];
  function open(i: number) {
    setIndex(i);
    viewer.current?.showModal();
  }
  function move(step: number) {
    setIndex((i) => (i + step + slides.length) % slides.length);
  }
  const thumbnails = (
      <div className="monitoring-gallery" style={count === 2 ? { gridTemplateColumns: "1fr" } : undefined}>
        {slides.slice(0, count).map((item, i) => (
          <button
            key={item.src}
            className="monitoring-media"
            type="button"
            onClick={() => open(i)}
            aria-haspopup="dialog"
          >
            <span>
              <Image src={item.src} alt="" unoptimized fill />
            </span>
            <strong>
              {item.title}
              <Maximize2 size={14} aria-hidden="true" />
            </strong>
          </button>
        ))}
      </div>
  );
  const lightbox = (
      <dialog
        ref={viewer}
        className="monitoring-viewer"
        onCancel={(event) => event.stopPropagation()}
        aria-label="Project image viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            move(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
        onTouchStart={(e) => {
          const t = e.touches[0];
          start.current =
            e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchCancel={() => {
          start.current = null;
        }}
        onTouchEnd={(e) => {
          const origin = start.current;
          start.current = null;
          if (!origin || e.touches.length) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - origin.x;
          if (
            Math.abs(dx) > 50 &&
            Math.abs(dx) > Math.abs(t.clientY - origin.y) * 1.5
          )
            move(dx < 0 ? 1 : -1);
        }}
      >
        <header>
          <span>
            {index + 1} / {slides.length}
          </span>
          <a href={current.src} target="_blank" rel="noopener noreferrer">
            Original size <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            aria-label="Close image viewer"
            onClick={() => viewer.current?.close()}
          >
            <X />
          </button>
        </header>
        <div className="monitoring-stage">
          <Image
            key={current.src}
            src={current.src}
            alt={current.title}
            unoptimized
            fill
          />
        </div>
        <div className="monitoring-controls">
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          <div aria-live="polite" aria-atomic="true">
            <strong>{current.title}</strong>
            <p>{current.caption}</p>
          </div>
          <button type="button" aria-label="Next image" onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
      </dialog>
  );
  return { open, thumbnails, lightbox };
}
