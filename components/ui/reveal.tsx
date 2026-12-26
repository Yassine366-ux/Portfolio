"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Reveal({ children, className, delay = 0, eager = false }: {
  children: ReactNode; className?: string; delay?: number; eager?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const end = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={`reveal ${className ?? ""}`}
      initial={{ opacity: 0.82, y: 18 }}
      animate={eager ? end : undefined}
      whileInView={eager ? undefined : end}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
