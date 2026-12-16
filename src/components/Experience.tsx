"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { Reveal } from "./Motion";
import type { Portfolio } from "@/types/portfolio";

export function Experience({ data }: { data: Portfolio["experience"] }) {
  const timelineRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 55%"],
  });

  useEffect(() => {
    const updateActiveItem = () => {
      const focusLine = window.innerHeight * 0.42;
      let nextIndex = 0;

      for (let index = 0; index < data.items.length; index += 1) {
        const item = itemRefs.current[index];
        if (!item) continue;

        const rect = item.getBoundingClientRect();
        if (rect.top <= focusLine) {
          nextIndex = index;
          if (rect.bottom >= focusLine) break;
        } else {
          break;
        }
      }

      setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
    };

    updateActiveItem();
    let frame = 0;
    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveItem);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [data.items.length]);

  return (
    <section
      id={data.id}
      aria-labelledby="experience-title"
      className="overflow-hidden w-full"
    >
      {/* Ambient teal glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#64E6D6]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[#64E6D6]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 hidden h-64 w-64 rounded-full border border-[#64E6D6]/15 sm:block"
      />

      {/* Decorative vertical label */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 right-7 top-24 z-0 hidden flex-col items-center gap-4 text-[10px] font-medium uppercase tracking-[0.34em] text-slate-400/50 xl:flex"
      >
        <span className="h-6 w-px bg-gradient-to-b from-transparent to-[#64E6D6]/60" />
        <span className="[writing-mode:vertical-rl]">Career Path</span>
        <span className="w-px flex-1 bg-gradient-to-b from-[#64E6D6]/40 to-transparent" />
      </div>

      <div className="relative z-10">
        <Reveal>
          <header className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#64E6D6] sm:text-sm">
              {data.eyebrow}
            </p>
            <h2
              id="experience-title"
              className="mt-3 text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {data.title}
            </h2>
            {data.description && (
              <p className="mt-4 text-sm leading-relaxed text-slate-300/80 sm:text-base">
                {data.description}
              </p>
            )}
          </header>
        </Reveal>

        <ol ref={timelineRef} className="relative mt-10 sm:mt-12 lg:mt-16">
          {/* Glowing timeline rail */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-0 top-2 w-px -translate-x-1/2"
          >
            <span className="absolute inset-0 bg-gradient-to-b from-[#64E6D6]/25 via-[#64E6D6]/10 to-transparent" />
            <motion.span
              style={reduceMotion ? { scaleY: 1 } : { scaleY: scrollYProgress }}
              className="absolute inset-0 origin-top bg-gradient-to-b from-[#64E6D6] via-[#64E6D6]/55 to-transparent shadow-[0_0_12px_rgba(100,230,214,0.55)]"
            />
          </span>

          {data.items.map((e, i) => {
            const isActive = i === activeIndex;

            return (
              <li
                key={`${e.role}-${i}`}
                ref={(element) => {
                  itemRefs.current[i] = element;
                }}
                className="relative mb-8 pl-8 last:mb-0 sm:mb-10 sm:pl-11 lg:mb-12 lg:pl-14"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 -translate-x-1/2 rounded-full bg-[#64E6D6] transition-all duration-300 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "top-5 h-3.5 w-3.5 shadow-[0_0_0_5px_rgba(100,230,214,0.12),0_0_22px_5px_rgba(100,230,214,0.55)] sm:top-6 lg:top-8"
                      : "top-1.5 h-2.5 w-2.5 shadow-[0_0_0_4px_rgba(100,230,214,0.10),0_0_14px_3px_rgba(100,230,214,0.45)]"
                  }`}
                />

                <Reveal delay={i * 0.08} y={16}>
                  <article
                    className={`rounded-2xl border transition-all duration-300 ease-out motion-reduce:transition-none ${
                      isActive
                        ? "border-white/10 bg-white/[0.045] p-5 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-6 lg:p-8"
                        : "border-transparent bg-transparent px-5 py-1 sm:px-6 lg:px-8"
                    }`}
                  >
                    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#64E6D6] sm:text-xs">
                      <span>{e.period}</span>
                      <span aria-hidden="true" className="h-3 w-px bg-[#64E6D6]/30" />
                      <span>{e.type}</span>
                    </p>
                    <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl lg:text-2xl">
                      {e.role}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300/80 sm:text-[0.95rem]">
                      {e.company} <span className="text-slate-500">·</span> {e.type}
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300/85 sm:mt-5 sm:text-[0.95rem]">
                      {e.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#64E6D6] shadow-[0_0_8px_rgba(100,230,214,0.55)]"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
