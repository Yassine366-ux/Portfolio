import { CursorHalo } from "@/components/ui/cursor-halo";
import { Certifications } from "@/components/sections/certifications";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { AvailabilitySection } from "@/components/sections/availability";
import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { ExperienceTimeline } from "@/components/sections/timeline";
import { Hero } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects";
import { ServicesSection } from "@/components/sections/services";
import { SkillsSection } from "@/components/sections/skills";
import { StatsSection } from "@/components/sections/stats";
import { TestimonialsSection } from "@/components/sections/testimonials";

export function PortfolioPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <AvailabilitySection />
        <ProjectsSection />
        <AboutSection />
        <StatsSection />
        <SkillsSection />
        <ServicesSection />
        <ExperienceTimeline />
        <Certifications />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <CursorHalo />
    </>
  );
}
