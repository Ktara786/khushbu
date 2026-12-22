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
    // Hidden by default; only an explicit "0" turns the globe on.
    return window.localStorage.getItem(STORAGE_KEY) !== "0";
  } catch {
    return true;
  }
}

function getServerSnapshot() {
  return true;
}

/** Persisted globe visibility preference (hidden by default), shared between the navbar toggle and SiteGlobe. */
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

  return (
    <button
      type="button"
      onClick={() => setGlobeHidden(!hidden)}
      aria-label="Toggle globe"
      className="btn-ghost !min-h-11 !w-11 !px-0 hover:text-[#0f766e] dark:hover:text-[#64E6D6]"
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
    </button>
  );
}
