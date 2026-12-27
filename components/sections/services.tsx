import { Code2, ShieldCheck, CheckCircle2, GitBranch, type LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/portfolio-data";

const icons: Record<string, LucideIcon> = { code: Code2, shield: ShieldCheck, check: CheckCircle2, diagram: GitBranch };

export function ServicesSection() {
  return (
    <section className="section-shell content-section capabilities-section" aria-label="Capabilities">
      <SectionHeader eyebrow="Capabilities" title="How I can contribute." />
      <div className="service-grid">
        {services.map((service, index) => {
          const Icon = icons[service.icon] ?? Code2;
          return <Reveal key={service.title} delay={index * 0.05} className="service-card"><Icon size={24} aria-hidden="true" /><h3>{service.title}</h3><p>{service.description}</p></Reveal>;
        })}
      </div>
    </section>
  );
}
