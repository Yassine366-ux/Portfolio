import type { Project } from "./portfolio-data";

const folder = "/images/projects/zabbix/";
export const zabbix: Project = {
  title: "Infrastructure Monitoring with Zabbix 7.4",
  metric: "DevOps & Infrastructure",
  description:
    "I built a centralized monitoring system at EMSI Rabat to track two Ubuntu virtual machines on a Windows 11 host. Zabbix collects system metrics and checks network reachability independently.",
  tags: [
    "Zabbix",
    "Ubuntu",
    "Linux",
    "Microsoft Hyper-V",
    "Windows",
    "MariaDB",
    "Apache",
  ],
  image: folder + "dashboard.webp",
};

export const dashboardViews = [
  {
    title: "Infrastructure overview",
    src: zabbix.image,
    caption:
      "The EMSI dashboard brings VM availability, agent status, ICMP latency and alerts by severity into one view.",
  },
  {
    title: "CPU and memory",
    src: folder + "resources.webp",
    caption:
      "Dashboard detail · The time series compare CPU and memory use on the monitoring server and the agent.",
  },
  {
    title: "Disk utilization",
    src: folder + "disks.webp",
    caption:
      "Dashboard detail · Separate gauges show how much of the root filesystem each virtual machine uses.",
  },
  {
    title: "Network traffic",
    src: folder + "traffic.webp",
    caption:
      "Dashboard detail · The eth0 graph distinguishes incoming and outgoing traffic on Ubuntu-Agent.",
  },
];
export const architecture = {
  title: "Hyper-V monitoring architecture",
  src: folder + "topology.webp",
  caption:
    "The server requests metrics over TCP 10050. ICMP echo requests and replies follow a separate path to measure reachability, latency and packet loss.",
};
