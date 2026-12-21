"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import type { Portfolio } from "@/types/portfolio";
import { GlobeToggle } from "@/components/GlobeToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import logo from "@/app/icon.png";

type Props = { person: Portfolio["person"]; navigation: Portfolio["navigation"] };

export function Navbar({ person, navigation }: Props) {
  const [active, setActive] = useState(navigation.links[0]?.href ?? "");
  const [open, setOpen] = useState(false);
  const isResumeLink = navigation.cta.href.toLowerCase().endsWith(".pdf");

  useEffect(() => {
    const ids = navigation.links.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [navigation.links]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
    <motion.header initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full">
      <div className="border-b border-white/70 bg-white/60 shadow-glass backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-canvas/80 dark:shadow-glass-dark">
        <div className="mx-auto flex items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <a href="#home" className="flex items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand" aria-label={`${person.name}, back to top`}>
            <span className="relative h-11 w-11 rounded-xl overflow-hidden  shadow-glass transition-colors duration-300 ">
              <img src={logo.src} alt={`${person.name} logo`} className="h-full w-full object-cover" />
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-semibold">{person.name}</span>
              <span className="block text-[11px] text-muted">{person.titleShort}</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} aria-current={active === l.href ? "true" : undefined}
                    className={`rounded-lg px-4 py-2 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${active === l.href ? "bg-white font-semibold shadow-glass dark:bg-white/10 dark:shadow-none" : "text-muted hover:text-ink"}`}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <GlobeToggle />
            <ThemeToggle />
            <a href={navigation.cta.href} className="btn-ghost hidden !min-h-11 sm:inline-flex">
              {navigation.cta.label} {isResumeLink ? <Download size={16} aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
            </a>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
              className="btn-ghost !min-h-11 !w-11 !px-0 lg:hidden">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="glass mx-4 mt-2 rounded-2xl p-3 lg:hidden">
            <ul>
              {navigation.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} aria-current={active === l.href ? "true" : undefined}
                    className={`flex min-h-12 items-center rounded-xl px-4 text-base ${active === l.href ? "bg-white font-semibold dark:bg-white/10" : "text-muted"}`}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a href={navigation.cta.href} onClick={() => setOpen(false)} className="btn-primary w-full">{navigation.cta.label}</a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
    </div>
  );
}
