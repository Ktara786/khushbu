"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { HeroGlobe } from "./HeroGlobe";
import type { Portfolio } from "@/types/portfolio";

/** Elements that should keep their normal click behaviour instead of grabbing the globe. */
const IGNORE_CLICK_TARGET = [
  "a",
  "button",
  "input",
  "textarea",
  "select",
  "label",
  "summary",
  "[contenteditable='true']",
  "[role='button']",
  "[role='link']",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "li",
  "blockquote",
  "article",
  ".tile",
  ".glass",
  ".panel",
  "nav",
  "header",
  "footer",
].join(", ");

/**
 * Site-wide animated background globe.
 *
 * The layer is fixed, so as the page scrolls the globe stays behind every
 * section. Its horizontal path uses viewport units to roam the full width,
 * the vertical cycle runs at a different speed, and a third cycle scales it
 * up and down. Opacity eases back after the hero so section content stays
 * comfortable to read.
 *
 * Clicking the globe pauses the background motion, brings it into the
 * foreground, and lets the visitor spin it by dragging (or with the arrow
 * keys). Clicking Done, clicking outside it, or pressing Escape releases it.
 */
export function SiteGlobe({
  projects,
  skills,
}: {
  projects: Portfolio["projects"]["items"];
  skills: Portfolio["skills"]["categories"];
}) {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500, 1100], [0.92, 0.6, 0.42]);
  const [playing, setPlaying] = useState(false);
  const globeRef = useRef<HTMLDivElement>(null);

  const stopPlaying = useCallback(() => setPlaying(false), []);

  // Clicking a visible part of the globe pauses the drift and opens the play layer.
  useEffect(() => {
    if (playing) return;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(IGNORE_CLICK_TARGET)) return;

      const globe = globeRef.current;
      if (!globe) return;

      const rect = globe.getBoundingClientRect();
      const radius = Math.min(rect.width, rect.height) / 2;
      if (radius <= 0) return;

      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      if (dx * dx + dy * dy > radius * radius) return;

      setPlaying(true);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [playing]);

  // While playing, lock page scroll and let Escape release the globe.
  useEffect(() => {
    if (!playing) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPlaying(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [playing]);

  return (
    <div
      role={playing ? "dialog" : undefined}
      aria-modal={playing || undefined}
      aria-label={playing ? "Interactive globe" : undefined}
      aria-hidden={playing ? undefined : "true"}
      className={`pointer-events-none fixed inset-0 overflow-hidden ${
        playing ? "z-[60]" : "-z-[1]"
      }`}
    >
      {playing && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pointer-events-auto absolute inset-0 touch-none bg-canvas/70 backdrop-blur-[3px] dark:bg-canvas/75"
          onClick={stopPlaying}
        />
      )}

      <motion.div
        style={{ opacity: playing ? 1 : opacity }}
        className="absolute inset-0 z-10"
      >
        <div className="flex h-full w-full items-center justify-center">
          <div
            className={`aspect-square w-[min(400px,112vw)] sm:w-[min(520px,92vw)] lg:w-[min(600px,58vw)] ${
              playing
                ? "globe-motion-paused pointer-events-auto cursor-grab touch-none active:cursor-grabbing"
                : ""
            }`}
          >
            <div className="globe-motion globe-drift-x h-full w-full">
              <div className="globe-motion globe-drift-y h-full w-full">
                <div className="globe-motion globe-drift-rotate h-full w-full">
                  <div className="globe-motion globe-drift-scale h-full w-full">
                    <div ref={globeRef} className="h-full w-full">
                      <HeroGlobe
                        projects={projects}
                        categories={skills}
                        interactive={playing}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {playing && (
        <>
          <p className="sr-only">
            Drag with a pointer or use the arrow keys to spin the globe. Press
            Escape or activate Done to return to the page.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center px-4 sm:bottom-7"
          >
            <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/80 bg-white/90 p-1.5 pl-4 text-xs font-medium text-muted shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-[#071629]/90 dark:shadow-glass-dark">
              <span className="hidden sm:inline">Drag the globe to spin it</span>
              <span className="sm:hidden">Drag to spin</span>
              <button
                type="button"
                autoFocus
                onClick={stopPlaying}
                className="inline-flex min-h-9 items-center rounded-full bg-ink px-4 text-xs font-semibold text-canvas transition hover:bg-[#2a2a40] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:hover:bg-white/90"
              >
                Done
              </button>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}
