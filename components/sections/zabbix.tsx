"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Stack, useProjectGallery } from "./featured-project";
import { architecture, dashboardViews, zabbix } from "@/lib/zabbix";
import { profile } from "@/lib/portfolio-data";

const slides = [...dashboardViews, architecture];
const diagramIndex = slides.length - 1;

export function ZabbixDetails() {
  const { open, thumbnails, lightbox } = useProjectGallery(slides, dashboardViews.length);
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
      <Stack tags={zabbix.tags} />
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
      {thumbnails}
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
      {lightbox}
    </div>
  );
}
