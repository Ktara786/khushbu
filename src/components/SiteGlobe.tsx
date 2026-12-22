"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useGlobeHidden } from "./GlobeToggle";
import { HeroGlobe } from "./HeroGlobe";
import type { Portfolio } from "@/types/portfolio";

const DOUBLE_CLICK_MS = 350;
const SINGLE_CLICK_DELAY_MS = 350;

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
 * Double-clicking the globe hides it until the next scroll.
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
  const [hidden, setHidden] = useState(false);
  const persistedHidden = useGlobeHidden();
  const visuallyHidden = persistedHidden || hidden;
  const globeRef = useRef<HTMLDivElement>(null);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastClick = useRef<{ time: number; x: number; y: number } | null>(null);

  const stopPlaying = useCallback(() => setPlaying(false), []);

  // A single click waits briefly so a double-click can hide the globe instead.
  useEffect(() => {
    if (playing || visuallyHidden) return;

    const clearPendingClick = () => {
      if (clickTimer.current !== null) {
        clearTimeout(clickTimer.current);
        clickTimer.current = null;
      }
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const globe = globeRef.current;
      const rect = globe?.getBoundingClientRect();
      const radius = rect ? Math.min(rect.width, rect.height) / 2 : 0;
      const dx = rect ? event.clientX - (rect.left + rect.width / 2) : 0;
      const dy = rect ? event.clientY - (rect.top + rect.height / 2) : 0;
      const onGlobe =
        Boolean(rect) &&
        radius > 0 &&
        !target.closest(IGNORE_CLICK_TARGET) &&
        dx * dx + dy * dy <= radius * radius;

      if (!onGlobe) {
        clearPendingClick();
        lastClick.current = null;
        return;
      }

      clearPendingClick();
      const now = performance.now();
      const previous = lastClick.current;
      const isDoubleClick =
        event.detail >= 2 ||
        (previous !== null &&
          now - previous.time <= DOUBLE_CLICK_MS &&
          Math.hypot(event.clientX - previous.x, event.clientY - previous.y) <= 36);

      if (isDoubleClick) {
        lastClick.current = null;
        setPlaying(false);
        setHidden(true);
        return;
      }

      lastClick.current = { time: now, x: event.clientX, y: event.clientY };
      clickTimer.current = setTimeout(() => {
        clickTimer.current = null;
        lastClick.current = null;
        setPlaying(true);
      }, SINGLE_CLICK_DELAY_MS);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearPendingClick();
    };
  }, [playing, hidden]);

  // The globe comes back on scroll only when hidden by double-click, not when
  // hidden by the navbar toggle (that stays hidden until the toggle is clicked).
  useEffect(() => {
    if (persistedHidden || !hidden) return;
    const reveal = () => setHidden(false);
    window.addEventListener("scroll", reveal, { passive: true, once: true });
    return () => window.removeEventListener("scroll", reveal);
  }, [persistedHidden, hidden]);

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
    <>
      <div
        data-site-globe
        role={playing ? "dialog" : undefined}
        aria-modal={playing || undefined}
        aria-label={playing ? "Interactive globe" : undefined}
        aria-hidden={playing ? undefined : "true"}
        className={`pointer-events-none fixed inset-0 overflow-hidden ${
          playing ? "z-[60]" : "-z-[1]"
        } ${visuallyHidden ? "opacity-0" : ""}`}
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
        initial={false}
        animate={{ opacity: hidden ? 0 : 1 }}
        transition={{ duration: hidden ? 0.22 : 0.35, ease: "easeOut" }}
        className="absolute inset-0 z-10"
      >
        <motion.div
          style={{ opacity: playing ? 1 : opacity }}
          className="absolute inset-0"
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
    </>
  );
}
