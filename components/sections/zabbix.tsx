"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { TechnologyIcon } from "@/components/ui/technology-icon";
import { architecture, dashboardViews, zabbix } from "@/lib/zabbix";
import { profile } from "@/lib/portfolio-data";
import "./zabbix.css";

function Stack() {
  return (
    <ul className="tag-list monitoring-stack" aria-label="Technologies">
      {zabbix.tags.map((tag) => (
        <li key={tag} className="project-tech">
          <TechnologyIcon name={tag} size={18} />
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function ZabbixFeature({ onOpen }: { onOpen: () => void }) {
  return (
    <Reveal className="project-reveal monitoring-feature">
      <article className="project-card">
        <button
          className="project-card-open"
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          aria-label={"View details: " + zabbix.title}
        >
          <div className="project-image-wrap">
            <Image
              src={zabbix.image}
              fill
              unoptimized
              className="project-image"
              alt="Zabbix dashboard showing VM availability, resource usage and network traffic"
            />
          </div>
          <div className="monitoring-copy">
            <p className="project-category">{zabbix.metric}</p>
            <h3>{zabbix.title}</h3>
            <p className="project-description">
              Monitoring two Ubuntu VMs on Hyper-V with passive agent checks and
              independent ICMP probes.
            </p>
            <Stack />
            <span className="monitoring-cta">
              View project <ArrowUpRight size={16} />
            </span>
          </div>
        </button>
      </article>
    </Reveal>
  );
}

const slides = [...dashboardViews, architecture];
const diagramIndex = slides.length - 1;

export function ZabbixDetails() {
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
  return (
    <div className="monitoring-details">
      <p className="monitoring-meta">
        Completed · Academic engineering project · EMSI Rabat · {profile.name}
      </p>
      <h3>Project overview</h3>
      <p>{zabbix.description}</p>
      <h3>Objectives</h3>
      <p>
        Distinguish a host that cannot be reached from one that responds to ping
        but has stopped reporting metrics. Compare resource usage across both
        machines over the same time period.
      </p>
      <h3>Technical architecture</h3>
      <button
        type="button"
        className="monitoring-media"
        onClick={() => open(diagramIndex)}
        aria-label="Enlarge architecture diagram"
        aria-haspopup="dialog"
      >
        <Image
          src={architecture.src}
          width={1100}
          height={403}
          unoptimized
          alt="Windows 11 hosts Ubuntu-Zabbix and Ubuntu-Agent through Microsoft Hyper-V"
        />
      </button>
      <div className="monitoring-flow">
        <ArrowDown size={16} /> Zabbix frontend · Monitoring dashboard
      </div>
      <p>{architecture.caption}</p>
      <h3>Technologies used</h3>
      <Stack />
      <h3>Key features</h3>
      <ul className="monitoring-list">
        <li>VM availability, agent status and alerts by severity</li>
        <li>CPU and memory trends, disk usage and network traffic</li>
        <li>ICMP round-trip latency and packet loss</li>
      </ul>
      <h3>Implementation</h3>
      <p>
        I created two virtual machines in Hyper-V. On Ubuntu-Zabbix, I installed
        Zabbix Server 7.4.16 and MariaDB on Ubuntu Server 26.04 LTS, with Apache
        serving the web frontend.
      </p>
      <p>
        On Ubuntu-Agent, I configured Zabbix Agent 2 (7.4.16) for passive
        checks. The server initiates each request and the agent returns the
        requested metric. I added ICMP checks that run independently of the
        agent.
      </p>
      <h3>Monitoring dashboard</h3>
      <p>{dashboardViews[0].caption}</p>
      <h3>Screenshot gallery</h3>
      <div className="monitoring-gallery">
        {dashboardViews.map((item, i) => (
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
      <h3>Results</h3>
      <p>
        The dashboard capture shows both VMs available and the agent responding.
        The separate disk gauges and time series make it possible to compare the
        two hosts without switching dashboards.
      </p>
      <h3>Skills acquired</h3>
      <p>
        Linux server administration, Hyper-V networking, database integration,
        passive agent configuration, ICMP diagnostics and dashboard design.
      </p>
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
    </div>
  );
}
