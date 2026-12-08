"use client";

// shared/components/ui/FadeIn.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Fade-in + slide-up animation wrapper using Framer Motion.
// Used in the candidate & HR dashboards.
// ─────────────────────────────────────────────────────────────────────────────

import { m as motion } from "framer-motion";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}

export function FadeIn({ children, delay = 0, y = 18 }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
