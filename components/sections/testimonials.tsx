import { Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { testimonials } from "@/lib/portfolio-data";

export function TestimonialsSection() {
  return (
    <section className="section-shell content-section" aria-label="Portfolio references">
      <SectionHeader eyebrow="References" title="Professional strengths." description="The original portfolio includes these short references written from strengths described in the CV." />
      <div className="testimonials-grid">
        {testimonials.map((item, index) => <Reveal className="testimonial-card" key={item.author} delay={index * 0.06}><Quote size={25} aria-hidden="true"/><figure><blockquote>{item.quote}</blockquote><figcaption><strong>{item.author}</strong><span>{item.role}</span></figcaption></figure></Reveal>)}
      </div>
    </section>
  );
}
