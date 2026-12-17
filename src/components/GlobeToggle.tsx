"use client";

import { useSyncExternalStore } from "react";
import { Globe } from "lucide-react";

const STORAGE_KEY = "globe-hidden";
const CHANGE_EVENT = "globe-visibility-change";

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

/** Persisted "hide globe" preference, shared between the navbar toggle and SiteGlobe. */
export function useGlobeHidden() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setGlobeHidden(hidden: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, hidden ? "1" : "0");
  } catch {}
  document.documentElement.classList.toggle("globe-hidden", hidden);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function GlobeToggle() {
  const hidden = useGlobeHidden();
  const label = hidden ? "Show globe" : "Hide globe";

  return (
    <button
      type="button"
      onClick={() => setGlobeHidden(!hidden)}
      aria-label={label}
      className="btn-ghost group relative !min-h-11 !w-11 !px-0"
    >
      <span className="relative grid place-items-center">
        <Globe size={20} aria-hidden="true" className={hidden ? "opacity-45" : undefined} />
        {hidden && (
          <span
            aria-hidden="true"
            className="absolute h-[2px] w-[22px] rotate-45 rounded-full bg-current ring-[3px] ring-white/80 dark:ring-canvas"
          />
        )}
      </span>
      <span
        role="tooltip"
        className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/80 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-ink opacity-0 shadow-glass backdrop-blur-xl transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 dark:border-white/10 dark:bg-[#071629]/95 dark:text-white dark:shadow-glass-dark"
      >
        {label}
      </span>
    </button>
  );
}
