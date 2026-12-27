import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlowButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "glass" | "ghost";
};

export function GlowButton({ children, className, variant = "primary", ...props }: GlowButtonProps) {
  return (
    <a className={cn("action-button", `action-${variant}`, className)} {...props}>
      {children}
    </a>
  );
}
