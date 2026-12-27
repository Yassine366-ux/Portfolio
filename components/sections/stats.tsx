import { Reveal } from "@/components/ui/reveal";
import { stats } from "@/lib/portfolio-data";

export function StatsSection() {
  return (
    <section className="section-shell stats-section" aria-label="Portfolio highlights">
      <Reveal className="stats-grid">
        {stats.map(stat => <div className="stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
      </Reveal>
    </section>
  );
}
