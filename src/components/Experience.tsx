"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./Motion";
import type { Portfolio } from "@/types/portfolio";

type ExperienceItem = Portfolio["experience"]["items"][number];
type CompanyGroup = { company: string; roles: ExperienceItem[] };

function groupByCompany(items: ExperienceItem[]): CompanyGroup[] {
  const groups: CompanyGroup[] = [];

  for (const item of items) {
    const existing = groups.find((group) => group.company === item.company);
    if (existing) {
      existing.roles.push(item);
    } else {
      groups.push({ company: item.company, roles: [item] });
    }
  }

  return groups;
}

export function Experience({ data }: { data: Portfolio["experience"] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduceMotion = useReducedMotion();
  const companyGroups = groupByCompany(data.items);
  const companyCount = companyGroups.length;
  const activeGroup = companyGroups[activeIndex] ?? companyGroups[0];

  useEffect(() => {
    const keepActiveTabVisible = (behavior: ScrollBehavior) => {
      const tab = tabRefs.current[activeIndex];
      const tabList = tab?.parentElement;
      if (!tab || !tabList || tabList.scrollWidth <= tabList.clientWidth) return;

      const tabRect = tab.getBoundingClientRect();
      const listRect = tabList.getBoundingClientRect();
      const peekMargin = 32;
      const leftMargin = activeIndex > 0 ? peekMargin : 0;
      const rightMargin = activeIndex < companyCount - 1 ? peekMargin : 0;

      if (tabRect.left < listRect.left + leftMargin) {
        tabList.scrollBy({
          left: tabRect.left - listRect.left - leftMargin,
          behavior,
        });
      } else if (tabRect.right > listRect.right - rightMargin) {
        tabList.scrollBy({
          left: tabRect.right - listRect.right + rightMargin,
          behavior,
        });
      }
    };

    keepActiveTabVisible(reduceMotion ? "auto" : "smooth");
    const handleResize = () => keepActiveTabVisible("auto");
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex, companyCount, reduceMotion]);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % companyCount;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + companyCount) % companyCount;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = companyCount - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  if (!activeGroup) return null;

  return (
    <section
      id={data.id}
      aria-labelledby="experience-title"
      className="overflow-hidden "
    >
      <Reveal>
        <header className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0f766e] dark:text-[#64E6D6] sm:text-sm">
            {data.eyebrow}
          </p>
          <h2
            id="experience-title"
            className="mt-2.5 text-3xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            {data.title}
          </h2>
          {data.description && (
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300/75 sm:text-base">
              {data.description}
            </p>
          )}
        </header>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-9 sm:gap-5 md:mt-10 md:grid-cols-[215px_minmax(0,1fr)] md:gap-0 lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[245px_minmax(0,1fr)]">
          {/* Company tabs */}
          <div
            role="tablist"
            aria-label="Companies"
            className="flex min-w-0 gap-1.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-col md:gap-1 md:overflow-visible md:pb-0 md:pr-4 lg:pr-5"
          >
            {companyGroups.map((group, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={group.company}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`experience-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="experience-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`group relative shrink-0 rounded-r-lg border-l-2 px-3.5 py-2.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-[#64E6D6]/70 sm:px-4 sm:py-3 md:w-full md:shrink ${
                    isActive
                      ? "border-[#0f766e] bg-[#0f766e]/[0.07] dark:border-[#64E6D6] dark:bg-white/[0.06]"
                      : "border-transparent hover:bg-slate-900/[0.035] dark:hover:bg-white/[0.03]"
                  }`}
                >
                  <span
                    className={`block whitespace-nowrap text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-[#0f766e] dark:text-[#64E6D6]"
                        : "text-slate-700 group-hover:text-slate-900 dark:text-slate-300 dark:group-hover:text-slate-100"
                    }`}
                  >
                    {group.company}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Experience details */}
          <div
            id="experience-panel"
            role="tabpanel"
            aria-labelledby={`experience-tab-${activeIndex}`}
            className="min-w-0 border-t border-slate-900/10 pt-5 dark:border-white/10 md:border-l md:border-t-0 md:pl-6 md:pt-0 lg:pl-9 xl:pl-10"
          >
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              {activeGroup.roles.map((experience, roleIndex) => (
                <div
                  key={`${experience.role}-${experience.period}-${roleIndex}`}
                  className={
                    roleIndex > 0
                      ? "mt-7 border-t border-slate-900/10 pt-7 dark:border-white/10"
                      : undefined
                  }
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f766e] dark:text-[#64E6D6] sm:text-xs">
                    <span>{experience.period}</span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-px bg-[#0f766e]/30 dark:bg-[#64E6D6]/30"
                    />
                    <span>{experience.type}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-slate-900 dark:text-white sm:text-2xl lg:text-[1.75rem]">
                    {experience.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300/85 sm:text-[0.95rem]">
                    {experience.company}
                  </p>

                  <ul className="mt-5 space-y-3 border-t border-slate-900/10 pt-5 text-sm leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300/80 sm:space-y-3.5 sm:text-[0.95rem]">
                    {experience.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.45em] h-0 w-0 shrink-0 border-y-[4px] border-l-[6px] border-y-transparent border-l-[#0f766e] dark:border-l-[#64E6D6]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
