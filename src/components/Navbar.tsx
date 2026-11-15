"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { Portfolio } from "@/types/portfolio";

type Props = { person: Portfolio["person"]; navigation: Portfolio["navigation"] };

export function Navbar({ person, navigation }: Props) {
  const [active, setActive] = useState(navigation.links[0]?.href ?? "");
  const [open, setOpen] = useState(false);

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
    <motion.header initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-3 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-6xl">
      <div className="glass flex items-center justify-between rounded-full py-2 pl-2 pr-2 sm:pr-3">
        <a href="#home" className="flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand" aria-label={`${person.name}, back to top`}>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-sm font-bold tracking-wide text-brand shadow-glass">{person.monogram}</span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-semibold">{person.name}</span>
            <span className="block text-[11px] text-muted">{person.title}</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={active === l.href ? "true" : undefined}
                  className={`rounded-full px-4 py-2 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${active === l.href ? "bg-white font-semibold shadow-glass" : "text-muted hover:text-ink"}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={navigation.cta.href} className="btn-ghost hidden !min-h-11 sm:inline-flex">
            {navigation.cta.label} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
            className="btn-ghost !min-h-11 !w-11 !px-0 lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="glass mt-2 rounded-3xl p-3 lg:hidden">
            <ul>
              {navigation.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} aria-current={active === l.href ? "true" : undefined}
                    className={`flex min-h-12 items-center rounded-2xl px-4 text-base ${active === l.href ? "bg-white font-semibold" : "text-muted"}`}>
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
  );
}
