"use client";
import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

/** Honors the visitor's reduced-motion setting for every animation below. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({ children, delay = 0, y = 18, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/** Gentle looping float for hero cards. */
export function Float({ children, delay = 0, amount = 8, className }: { children: ReactNode; delay?: number; amount?: number; className?: string }) {
  return (
    <motion.div className={className} animate={{ y: [0, -amount, 0] }}
      transition={{ duration: 6, delay, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}
