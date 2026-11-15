"use client";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "theme";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try { localStorage.setItem(STORAGE_KEY, next ? "dark" : "light"); } catch { /* ignore */ }
  }

  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark mode" title="Toggle dark mode"
      className="btn-ghost !min-h-11 !w-11 !px-0">
      {/* both icons are always rendered; CSS shows the right one based on the `dark` class set pre-paint */}
      <Moon size={20} aria-hidden="true" className="block dark:hidden" />
      <Sun size={20} aria-hidden="true" className="hidden dark:block" />
    </button>
  );
}
