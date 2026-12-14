"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Reveal } from "./Motion";
import { SectionHeader } from "./SectionHeader";
import { TechLogo } from "./TechLogo";
import type { Portfolio } from "@/types/portfolio";

type Skills = Portfolio["skills"];
type Item = Skills["categories"][number]["items"][number];

const ALL = "All";

export function Skills({ data }: { data: Skills }) {
  const tabs = [ALL, ...data.categories.map((c) => c.name)];
  const [active, setActive] = useState(ALL);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Slide the highlight pill under the active tab
  useLayoutEffect(() => {
    const move = () => {
      const el = tabRefs.current[active];
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [active]);

  const items: Item[] =
    active === ALL
      ? data.categories.flatMap((c) => c.items)
      : data.categories.find((c) => c.name === active)?.items ?? [];

  return (
    <section id={data.id} className="panel">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeader data={data} />

          {/* Tab switcher */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="relative flex gap-1 rounded-full border border-black/10 bg-white/60 p-1.5 dark:border-white/10 dark:bg-white/5"
          >
            <span
              aria-hidden
              className="absolute bottom-1.5 top-1.5 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-500/30 transition-all duration-500 ease-[cubic-bezier(.3,1.3,.5,1)]"
              style={{ left: pill.left, width: pill.width }}
            />
            {tabs.map((t) => (
              <button
                key={t}
                ref={(el) => {
                  tabRefs.current[t] = el;
                }}
                role="tab"
                aria-selected={active === t}
                onClick={() => setActive(t)}
                className={`relative z-10 rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  active === t ? "text-white" : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      {/* key={active} remounts the grid so the stagger animation replays on every tab change */}
      <ul
        key={active}
        className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
      >
        {items.map((it, i) => (
          <SkillTile key={it.name} item={it} index={i} />
        ))}
      </ul>

      <p className="mt-6 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="ping-dot h-2 w-2 rounded-full bg-emerald-400" />
        {items.length} technologies{active === ALL ? ", chosen for depth over breadth" : ` in ${active}`}
      </p>
    </section>
  );
}

function SkillTile({ item, index }: { item: Item; index: number }) {
  // Cursor-following spotlight
  const onMove = (e: React.PointerEvent<HTMLLIElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <li
      onPointerMove={onMove}
      style={{ animationDelay: `${index * 45}ms` }}
      className="skill-tile group relative flex min-h-[6.5rem] flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-black/5 bg-white/80 p-4 text-center text-xs transition duration-300 hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-glass dark:border-white/10 dark:bg-white/5 dark:hover:shadow-glass-dark
        before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 before:content-[''] hover:before:opacity-100
        before:bg-[radial-gradient(160px_circle_at_var(--mx,50%)_var(--my,50%),rgb(139_92_246/0.28),transparent_70%)]"
    >
      <span className="relative transition-transform duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:-rotate-6 group-hover:scale-125">
        <TechLogo item={item} />
      </span>
      <span className="relative font-medium">{item.name}</span>
    </li>
  );
}