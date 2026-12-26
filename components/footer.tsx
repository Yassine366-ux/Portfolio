import { ArrowUp } from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="section-shell site-footer">
      <div><strong>{profile.name}</strong><p>Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.</p></div>
      <SocialLinks />
      <a className="text-link" href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
    </footer>
  );
}
