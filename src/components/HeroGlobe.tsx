"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import { Globe } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { TechLogo } from "./TechLogo";
import type { Portfolio, TechItem } from "@/types/portfolio";

type Project = Portfolio["projects"]["items"][number];
type SkillCategory = Portfolio["skills"]["categories"][number];

type GlobeItem = { key: string; mobileHidden: boolean } & (
  | { kind: "project"; project: Project }
  | { kind: "tech"; tech: TechItem }
);

type PositionedItem = GlobeItem & {
  baseTheta: number;
  y: number;
  phase: number;
};

/** Technologies featured on the globe, in the order they orbit. */
const FEATURED_TECH = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "GraphQL",
  "Supabase",
  "PostgreSQL",
  "Shopify Hydrogen",
  "Medusa.js",
];

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const INITIAL_ROTATION = 0.55;
const AUTO_SPEED = 0.12; // radians per second
const SPREAD = 38; // % of the stage radius
const MIN_SCALE = 0.58;

/** Mix the four project previews with the site's tech logos, keeping a card in view. */
function buildItems(projects: Project[], categories: SkillCategory[]): GlobeItem[] {
  const byName = new Map<string, TechItem>();
  for (const category of categories) {
    for (const item of category.items) {
      if (item.logo && !byName.has(item.name)) byName.set(item.name, item);
    }
  }

  const techs = FEATURED_TECH.map((name) => byName.get(name)).filter(
    (item): item is TechItem => Boolean(item),
  );

  const items: GlobeItem[] = [];
  let techIndex = 0;

  const pushTech = (tech: TechItem | undefined) => {
    if (!tech) return;
    items.push({
      kind: "tech",
      key: `tech-${tech.name}`,
      tech,
      mobileHidden: techIndex >= 5,
    });
    techIndex += 1;
  };

  projects.forEach((project, index) => {
    items.push({
      kind: "project",
      key: `project-${project.slug}`,
      project,
      mobileHidden: index >= 3,
    });
    pushTech(techs[techIndex]);
    pushTech(techs[techIndex]);
  });

  while (techIndex < techs.length) pushTech(techs[techIndex]);

  return items;
}

/** Project one point of the sphere to the 2D stage, billboarded to face the viewer. */
function projectItem(item: PositionedItem, rotation: number, bob = 0) {
  const ring = Math.sqrt(Math.max(0, 1 - item.y * item.y));
  const theta = item.baseTheta + rotation;
  const x3 = Math.sin(theta) * ring;
  const z3 = Math.cos(theta) * ring;
  const depth = (z3 + 1) / 2;

  return {
    transform: `translate3d(${(x3 * SPREAD).toFixed(3)}%, ${(-item.y * SPREAD + bob).toFixed(3)}%, 0) scale(${(
      MIN_SCALE +
      (1 - MIN_SCALE) * depth
    ).toFixed(3)})`,
    opacity: (0.22 + 0.78 * depth).toFixed(3),
    zIndex: Math.round(depth * 100),
  };
}

function GlobeNode({ item }: { item: GlobeItem }) {
  if (item.kind === "project") {
    return (
      <div className="relative w-[7.1rem] sm:w-[9rem] lg:w-[9.8rem]">
        <span
          aria-hidden="true"
          className="absolute -inset-3 rounded-[1.75rem] bg-[#0f766e]/20 blur-xl dark:bg-[#64E6D6]/25"
        />
        <div className="relative rounded-xl bg-gradient-to-br from-[#0f766e]/80 via-[#2dd4bf]/45 to-[#0f766e]/60 p-px shadow-[0_18px_45px_-18px_rgba(15,118,110,0.55)] dark:from-[#64E6D6]/70 dark:via-[#0f766e]/50 dark:to-[#2dd4bf]/50 dark:shadow-[0_18px_45px_-15px_rgba(0,0,0,0.9)] sm:rounded-2xl">
          <div className="overflow-hidden rounded-[calc(0.75rem-1px)] border border-white/10 bg-[#071629] sm:rounded-[calc(1rem-1px)]">
            <div className="flex h-3 items-center gap-1 border-b border-white/10 bg-[#0d2130] px-1.5 sm:h-4 sm:px-2">
              <span className="h-1 w-1 rounded-full bg-[#ff5f56]" />
              <span className="h-1 w-1 rounded-full bg-[#ffbd2e]" />
              <span className="h-1 w-1 rounded-full bg-[#27c93f]" />
              <span className="ml-1 h-1 flex-1 rounded-full bg-white/10" />
            </div>
            <div className="relative aspect-[16/10]">
              <Image
                src={item.project.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 160px, (min-width: 640px) 145px, 115px"
                className="object-cover object-top"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#04141a]/45 via-transparent to-white/[0.06]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 ring-1 ring-inset ring-white/10"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/95 py-1 pl-1 pr-2.5 shadow-[0_10px_30px_-14px_rgba(15,118,110,0.45)] ring-1 ring-[#0f766e]/15 dark:border-white/15 dark:bg-[#071629]/95 dark:ring-[#64E6D6]/15 sm:gap-2 sm:py-1.5 sm:pl-1.5 sm:pr-3">
      <span className="grid h-5 w-5 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/[0.06] dark:bg-white/10 dark:ring-white/10 sm:h-6 sm:w-6">
        <TechLogo item={item.tech} size={14} />
      </span>
      <span className="whitespace-nowrap text-[10px] font-semibold tracking-tight text-ink dark:text-white sm:text-[11px]">
        {item.tech.name}
      </span>
    </div>
  );
}

export function HeroGlobe({
  projects,
  categories,
}: {
  projects: Project[];
  categories: SkillCategory[];
}) {
  const positioned = useMemo<PositionedItem[]>(() => {
    const items = buildItems(projects, categories);
    return items.map((item, index) => ({
      ...item,
      y: 1 - (2 * (index + 0.5)) / items.length,
      baseTheta: GOLDEN_ANGLE * index,
      phase: index * 1.7,
    }));
  }, [projects, categories]);

  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    let rotation = INITIAL_ROTATION;
    let raf = 0;
    let running = false;
    let last = 0;

    const paint = (now: number) => {
      positioned.forEach((item, index) => {
        const el = itemRefs.current[index];
        if (!el) return;
        const bob = reduced ? 0 : Math.sin(now / 1900 + item.phase) * 0.9;
        const point = projectItem(item, rotation, bob);
        el.style.transform = point.transform;
        el.style.opacity = point.opacity;
        el.style.zIndex = String(point.zIndex);
      });
    };

    const loop = (now: number) => {
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
      last = now;

      if (!reduced) rotation += AUTO_SPEED * dt;

      paint(now);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // Only animate while the globe is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    observer.observe(stage);

    const onMotionChange = (event: MediaQueryListEvent) => {
      reduced = event.matches;
    };

    motionQuery.addEventListener("change", onMotionChange);

    // Paint the first frame before the animation starts.
    paint(performance.now());
    start();

    return () => {
      stop();
      observer.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [positioned]);

  return (
    <div aria-hidden="true" className="relative h-full w-full select-none">
      <div ref={stageRef} className="relative h-full w-full">
        {/* Ambient atmosphere behind the sphere */}
        <div className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_48%,rgba(20,184,166,0.32),rgba(20,184,166,0.1)_44%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle_at_50%_48%,rgba(100,230,214,0.24),rgba(100,230,214,0.08)_46%,transparent_74%)]" />

        {/* Wireframe sphere */}
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute inset-0 h-full w-full text-[#0f766e]/45 dark:text-[#64E6D6]/30"
        >
          <g fill="none" stroke="currentColor" strokeWidth="0.55" opacity="0.85">
            <circle cx="100" cy="100" r="96" />
            <ellipse cx="100" cy="100" rx="96" ry="34" />
            <ellipse cx="100" cy="100" rx="96" ry="67" />
            <ellipse cx="100" cy="100" rx="34" ry="96" />
            <ellipse cx="100" cy="100" rx="67" ry="96" />
            <path d="M100 4v192" />
            <path d="M4 100h192" />
          </g>
        </svg>

        {/* Glass highlight on the sphere */}
        <div className="pointer-events-none absolute inset-[4%] rounded-full bg-[radial-gradient(circle_at_36%_28%,rgba(255,255,255,0.42),transparent_42%)] dark:bg-[radial-gradient(circle_at_36%_28%,rgba(255,255,255,0.08),transparent_46%)]" />

        {/* Tilted orbit rings with travelling satellites */}
        <div className="pointer-events-none absolute inset-[-2%] -rotate-[16deg] scale-y-[0.68]">
          <div className="absolute inset-0 rounded-full border border-dashed border-[#0f766e]/30 dark:border-[#64E6D6]/25" />
          <div className="absolute inset-0 animate-[spin_38s_linear_infinite] motion-reduce:animate-none">
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0f766e] shadow-[0_0_12px_rgba(15,118,110,0.75)] dark:bg-[#64E6D6] dark:shadow-[0_0_12px_rgba(100,230,214,0.9)]" />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-[7%] rotate-[24deg] scale-y-[0.82]">
          <div className="absolute inset-0 rounded-full border border-[#0f766e]/15 dark:border-[#64E6D6]/10" />
          <div className="absolute inset-0 animate-[spin_52s_linear_infinite_reverse] motion-reduce:animate-none">
            <span className="absolute left-0 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2dd4bf] shadow-[0_0_10px_rgba(45,212,191,0.85)] dark:bg-[#64E6D6]" />
          </div>
        </div>

        {/* Glowing core */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-[60] -translate-x-1/2 -translate-y-1/2">
          <span className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(20,184,166,0.4),transparent)] blur-xl dark:bg-[radial-gradient(closest-side,rgba(100,230,214,0.4),transparent)] sm:h-60 sm:w-60" />
          <div className="relative grid h-24 w-24 place-items-center rounded-full border border-white/40 bg-[radial-gradient(circle_at_32%_26%,#e6fffa_0%,#99f6e4_28%,#2dd4bf_58%,#0f766e_100%)] shadow-[0_0_55px_rgba(20,184,166,0.5),inset_0_2px_6px_rgba(255,255,255,0.6),inset_0_-14px_26px_rgba(4,40,36,0.55)] dark:border-white/25 dark:shadow-[0_0_65px_rgba(100,230,214,0.45),inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-14px_26px_rgba(2,24,22,0.6)] sm:h-28 sm:w-28 lg:h-32 lg:w-32">
            <span className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 sm:h-44 sm:w-44">
              <motion.span
                className="block h-full w-full rounded-full bg-[#2dd4bf]/45 blur-2xl dark:bg-[#64E6D6]/30"
                animate={reduceMotion ? undefined : { scale: [1, 1.18, 1], opacity: [0.5, 0.85, 0.5] }}
                transition={reduceMotion ? undefined : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
            <span className="absolute -inset-3 rounded-full border border-white/25 dark:border-white/15" />
            <span className="absolute -inset-6 animate-[spin_30s_linear_infinite] rounded-full border border-dashed border-white/25 motion-reduce:animate-none dark:border-white/15" />
            <Globe
              className="relative h-10 w-10 text-white drop-shadow-[0_2px_8px_rgba(4,60,54,0.5)] sm:h-12 sm:w-12 lg:h-14 lg:w-14"
              strokeWidth={1.1}
            />
          </div>
        </div>

        {/* Project screenshots + tech pills orbiting on the sphere */}
        <div className="pointer-events-none absolute inset-0">
          {positioned.map((item, index) => {
            const initial = projectItem(item, INITIAL_ROTATION);
            return (
              <div
                key={item.key}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className="absolute inset-0 will-change-transform"
                style={initial}
              >
                <div
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${
                    item.mobileHidden ? "hidden sm:block" : ""
                  }`}
                >
                  <GlobeNode item={item} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Sparkles */}
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute right-[3%] top-[23%] h-4 w-4 animate-pulse text-[#0f766e]/50 [animation-duration:4s] motion-reduce:animate-none dark:text-[#64E6D6]/50 sm:h-5 sm:w-5"
        >
          <path
            d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"
            fill="currentColor"
          />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute bottom-[12%] left-[5%] h-2.5 w-2.5 animate-pulse text-[#2dd4bf]/70 [animation-duration:5s] motion-reduce:animate-none dark:text-[#64E6D6]/40 sm:h-3 sm:w-3"
        >
          <path
            d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}
