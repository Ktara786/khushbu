"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactElement } from "react";
import { Download, Mail } from "lucide-react";

/**
 * Persistent recruiter call-to-action.
 *
 * Design: pill-shaped dark floating container at bottom-right with circular
 * icon buttons. Tooltip labels ("Resume", "Email", etc.) appear above each
 * button on hover.
 *
 * - Desktop: fixed floating pill bottom-right.
 * - Mobile: sticky bottom bar with same pill + circular buttons.
 */
type Props = {
  /** Public URL of the resume PDF (e.g. "/resume-22-new.pdf"). */
  resumeUrl: string;
  /** Email address without the "mailto:" scheme (e.g. "name@example.com"). */
  email: string;
};

type Action = {
  href: string;
  label: string;
  icon: ReactElement;
  isDownload?: boolean;
};

/** Tooltip bubble shown above a button on hover. */
function Tooltip({ label }: { label: string }) {
  return (
    <span
      className="absolute z-[70] left-1/2 -translate-x-1/2 -bottom-[36px] px-3 py-1.5 rounded-lg bg-white text-[11px] font-medium text-ink whitespace-nowrap shadow-float dark:bg-white/10 dark:text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-events-none"
    >
      {label}
    </span>
  );
}

/** Circular icon button with a hover tooltip above it. */
function IconButton({ href, label, icon, isDownload }: Action) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.92 }}
      className="relative group inline-block"
    >
      <a
        href={href}
        download={isDownload ? "" : undefined}
        target={href.startsWith("mailto:") || isDownload ? undefined : "_blank"}
        rel={href.startsWith("mailto:") || isDownload ? undefined : "noopener noreferrer"}
        aria-label={label}
        className="flex shrink-0 items-center justify-center w-12 h-12 rounded-full bg-white/90 text-ink border border-white/80 shadow-glass transition-all duration-200 hover:bg-white hover:shadow-float active:scale-95 dark:bg-white/5 dark:border-white/10 dark:text-accent dark:hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {icon}
      </a>
      <Tooltip label={label} />
    </motion.div>
  );
}

export function RecruiterCTA({ resumeUrl, email }: Props) {
  const reduced = useReducedMotion();
  const list: Action[] = [
    {
      href: resumeUrl,
      label: "Resume",
      isDownload: true,
      icon: <Download size={18} aria-hidden="true" />,
    },
    {
      href: `mailto:${email}`,
      label: "Email",
      icon: <Mail size={18} aria-hidden="true" />,
    },
  ];

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="z-[60] pointer-events-none"
    >
      {/* Desktop: floating pill bottom-right. */}
      <div className="pointer-events-auto fixed right-6 bottom-6 flex items-center gap-2 rounded-[2rem] px-3 py-2 bg-white/80 backdrop-blur-xl border border-white/90 shadow-float dark:bg-white/5 dark:border-white/10 dark:shadow-glass-dark hidden lg:flex">
        {list.map((a) => (
          <IconButton key={a.label} {...a} />
        ))}
      </div>

      {/* Mobile: sticky bottom bar with same pill design. */}
      <div
        className="pointer-events-auto fixed left-0 right-0 bottom-0 z-[60] flex justify-center lg:hidden"
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <div className="flex items-center gap-2 rounded-[2rem] px-3 py-2.5 bg-white/80 backdrop-blur-xl border border-white/90 shadow-float dark:bg-white/5 dark:border-white/10 dark:shadow-glass-dark">
          {list.map((a) => (
            <IconButton key={a.label} {...a} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
