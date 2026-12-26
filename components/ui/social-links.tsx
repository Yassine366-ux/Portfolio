import { Github, Linkedin, Mail, MessageCircle, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { socials } from "@/lib/portfolio-data";

const iconMap: Record<(typeof socials)[number]["icon"], LucideIcon> = {
  linkedin: Linkedin, github: Github, whatsapp: MessageCircle, mail: Mail
};

export function SocialLinks({ className, iconClassName }: { className?: string; iconClassName?: string }) {
  return (
    <div className={cn("social-links", className)} aria-label="Social and contact links">
      {socials.map((social) => {
        const Icon = iconMap[social.icon];
        const external = social.href.startsWith("https://");
        return (
          <a key={social.label} href={social.href}
            target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}
            aria-label={social.label} title={social.label} className={cn("social-link", iconClassName)}>
            <Icon size={19} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
