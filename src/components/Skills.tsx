"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Reveal } from "./Motion";
import { TechLogo } from "./TechLogo";
import type { Portfolio, SkillProficiency } from "@/types/portfolio";

type Skills = Portfolio["skills"];
type Item = Skills["categories"][number]["items"][number];

const ALL = "All" as const;
type Filter = typeof ALL | SkillProficiency;
const PROFICIENCY_ORDER: SkillProficiency[] = ["Strong", "Familiar"];

export function Skills({ data }: { data: Skills }) {
  const [active, setActive] = useState<Filter>(ALL);

  const totalCount = data.categories.reduce((count, category) => count + category.items.length, 0);

  const levels = useMemo(
    () =>
      Array.from(
        new Set(data.categories.flatMap((category) => category.items.map((item) => item.proficiency))),
      ).sort((a, b) => PROFICIENCY_ORDER.indexOf(a) - PROFICIENCY_ORDER.indexOf(b)),
    [data.categories],
  );

  const tabs: Filter[] = [ALL, ...levels];

  const groups = useMemo(
    () =>
      data.categories
        .map((category, index) => ({
          name: category.name,
          number: String(index + 1).padStart(2, "0"),
          items:
            active === ALL
              ? category.items
              : category.items.filter((item) => item.proficiency === active),
        }))
        .filter((group) => group.items.length > 0),
    [active, data.categories],
  );

  const visibleCount = groups.reduce((count, group) => count + group.items.length, 0);
  const technologyWord = totalCount === 1 ? "technology" : "technologies";

  return (
    <section id={data.id} aria-labelledby="skills-title" className="relative isolate">
      {/* Soft ambient lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(100,230,214,0.10),transparent)] dark:bg-[radial-gradient(closest-side,rgba(100,230,214,0.15),transparent)]" />
        <div className="absolute bottom-0 left-[6%] h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.06),transparent)] dark:bg-[radial-gradient(closest-side,rgba(56,189,248,0.09),transparent)]" />
      </div>

      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <header className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0f766e] dark:text-[#64E6D6] sm:text-[13px]">
              {data.eyebrow}
            </p>
            <h2
              id="skills-title"
              className="mt-2.5 text-3xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-4xl"
            >
              {data.title}
            </h2>
            {data.description && (
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300/75 sm:text-base">
                {data.description}
              </p>
            )}
          </header>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            {/* Technology count indicator */}
            <p
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-full border border-slate-900/[0.07] bg-white/70 px-3 py-1.5 text-[11px] font-medium text-slate-600 backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300/80 sm:text-xs"
            >
              <span
                aria-hidden="true"
                className="ping-dot h-1.5 w-1.5 rounded-full bg-emerald-400 dark:bg-[#64E6D6]"
              />
              <span>
                <span className="font-semibold tabular-nums text-slate-900 dark:text-white">
                  {visibleCount}
                </span>{" "}
                {active === ALL
                  ? `${technologyWord} · ${data.categories.length} categories`
                  : `of ${totalCount} ${technologyWord}`}
              </span>
            </p>

            {/* Proficiency filter */}
            <div
              role="group"
              aria-label="Filter technologies by proficiency"
              className="inline-flex items-center gap-1 rounded-full border border-slate-900/[0.08] bg-white/75 p-1 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#071629]/60 dark:shadow-none"
            >
              {tabs.map((tab) => {
                const selected = active === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(tab)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-[#64E6D6]/70 ${
                      selected
                        ? "bg-[#0f766e] text-white shadow-sm dark:bg-[#64E6D6] dark:text-[#04141a] dark:shadow-[0_0_18px_-4px_rgba(100,230,214,0.6)]"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-300/75 dark:hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>

      {/* key={active} replays the staggered entrance on every filter change */}
      <Reveal delay={0.08} className="mt-8 sm:mt-10">
        <ul
          key={active}
          className="grid grid-cols-1 items-start gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
        >
          {groups.map((group, index) => (
            <motion.li
              key={group.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0"
            >
              <SkillGroup number={group.number} title={group.name} items={group.items} />
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function SkillGroup({ number, title, items }: { number: string; title: string; items: Item[] }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-900/[0.07] bg-white/70 px-3.5 py-4 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#0f766e]/25 hover:shadow-[0_18px_40px_-22px_rgba(15,118,110,0.35)] dark:border-white/[0.08] dark:bg-[#071629]/55 dark:shadow-[0_16px_40px_-28px_rgba(0,0,0,0.9)] dark:hover:border-[#64E6D6]/25 dark:hover:bg-[#071629]/75 dark:hover:shadow-[0_20px_50px_-24px_rgba(100,230,214,0.25)]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full bg-transparent blur-2xl transition-colors duration-300 group-hover:bg-[#64E6D6]/15 dark:group-hover:bg-[#64E6D6]/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#0f766e]/30 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100 dark:via-[#64E6D6]/40"
      />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#0f766e] dark:text-[#64E6D6]/85">
            {number}
          </p>
          <h3 className="mt-1 text-base font-semibold leading-snug tracking-tight text-slate-900 dark:text-white">
            {title}
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f766e]/25 transition-all duration-300 group-hover:bg-[#0f766e] group-hover:shadow-[0_0_10px_rgba(15,118,110,0.5)] dark:bg-white/15 dark:group-hover:bg-[#64E6D6] dark:group-hover:shadow-[0_0_12px_rgba(100,230,214,0.7)]"
        />
      </div>

      <ul className="relative mt-3.5 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <SkillChip key={item.name} item={item} />
        ))}
      </ul>
    </article>
  );
}

function SkillChip({ item }: { item: Item }) {
  return (
    <li
      title={`${item.name} · ${item.proficiency}`}
      className="group/chip inline-flex items-center gap-1 rounded-lg border border-slate-900/[0.06] bg-white/80 py-1 pl-1 pr-1.5 text-xs font-medium text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-[#0f766e]/25 hover:bg-white hover:text-slate-900 hover:shadow-[0_6px_16px_-8px_rgba(15,118,110,0.35)] dark:border-white/[0.06] dark:bg-white/[0.035] dark:text-slate-200/90 dark:hover:border-[#64E6D6]/25 dark:hover:bg-white/[0.07] dark:hover:text-white dark:hover:shadow-[0_6px_18px_-8px_rgba(100,230,214,0.35)]"
    >
      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-slate-900/[0.045] ring-1 ring-slate-900/[0.05] transition duration-200 group-hover/chip:bg-white group-hover/chip:ring-[#0f766e]/15 dark:bg-white/[0.06] dark:ring-white/[0.08] dark:group-hover/chip:bg-white/[0.1] dark:group-hover/chip:ring-white/[0.14]">
        <TechLogo
          item={item}
          size={13}
          className="text-[#0f766e] dark:text-[#64E6D6]"
        />
      </span>
      <span>{item.name}</span>
      <span className="sr-only"> — {item.proficiency} proficiency</span>
    </li>
  );
}
