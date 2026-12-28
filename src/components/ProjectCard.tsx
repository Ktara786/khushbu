"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { Portfolio, Project } from "@/types/portfolio";

export function ProjectCard({
  project,
  labels,
  reverse = false,
}: {
  project: Project;
  labels: Pick<Portfolio["projects"], "liveLabel" | "sourceLabel" | "detailsLabel">;
  reverse?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);
  const active = hovered || tapped;

  // Desktop grid columns: normal = content left / image right, reversed mirrors it.
  const columns = reverse
    ? "lg:grid-cols-[54%_minmax(0,1fr)]"
    : "lg:grid-cols-[minmax(0,1fr)_54%]";
  const contentPlacement = reverse
    ? "lg:col-start-2 lg:row-start-1"
    : "lg:col-start-1 lg:row-start-1";
  const imagePlacement = reverse
    ? "lg:col-start-1 lg:row-start-1"
    : "lg:col-start-2 lg:row-start-1";

  // The description box bleeds into the image column (only on lg+).
  // Below lg it sits over the image from below instead.
  // When active on desktop the negative margin is removed so the summary
  // pulls back inside the content column — no horizontal overflow.
  const overlap = active
    ? "lg:ml-0 lg:mr-0"
    : reverse
      ? "lg:-ml-[26%]"
      : "lg:-mr-[26%]";

  // Mobile/tablet: summary starts at a margin-top that keeps at least half
  // of the image visible. When the image is tapped, the summary slides below
  // the image so both are fully visible.
  const summaryOffset = active
    ? "mt-[calc(56.25%_+_2.5rem)] sm:mt-[calc(56.25%_+_2.5rem)] lg:mt-0"
    : "mt-[48%] sm:mt-[34%] lg:mt-0";

  // Desktop: pill button with label. Mobile/tablet: bare icon button.
  const actionLink =
    "group flex h-10 w-10 items-center justify-center gap-2 rounded-xl text-ink transition-colors hover:text-brand dark:text-slate-300 dark:hover:text-white lg:h-auto lg:w-auto lg:justify-start lg:border lg:border-black/10 lg:bg-white/70 lg:px-3 lg:py-2 lg:text-xs lg:font-medium lg:text-slate-600 dark:lg:border-white/10 dark:lg:bg-white/[0.04] dark:lg:hover:border-white/10 dark:lg:hover:bg-white/10";

  return (
    <section
      className={`relative grid mb-20 grid-cols-1 gap-8 lg:mb-[7.5rem] lg:gap-12 ${columns}`}
      aria-label={project.title}
    >
      {/* Mobile/tablet: children flatten into the section grid. Desktop: one content column. */}
      <div
        className={`contents lg:flex lg:flex-col lg:gap-5 lg:min-w-0 lg:w-full lg:self-start ${contentPlacement}`}
      >
        {/* Eyebrow + title */}
        <div className="col-start-1 row-start-1 flex min-w-0 flex-col gap-4 lg:gap-5">
          <div className="flex items-center gap-2">
            <span className="text-brand dark:text-[#64E6D6] text-xs font-semibold uppercase tracking-[0.18em]">
              Featured Project
            </span>
            {!project.liveUrl && !project.sourceUrl && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/50 bg-amber-500/10 px-3 py-1 text-[10px] font-semibold tracking-wider text-amber-700 uppercase shadow-sm dark:border-amber-400/60 dark:bg-amber-900/20 dark:text-amber-300">
                Confidential
              </span>
            )}
          </div>

          {/* Title – clickable link to the project page */}
          <h2 className="text-ink dark:text-white text-2xl sm:text-3xl lg:text-3xl font-bold tracking-tight leading-[1.05] rounded">
            <Link
              href={`/projects/${project.slug}`}
              className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:focus-visible:ring-[#64E6D6] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-offset-[#0b141f]"
            >
              {project.title}
            </Link>
          </h2>
        </div>

        {/* Description box — overlaps the image bottom on mobile/tablet */}
        <div
          className={`relative z-10 col-start-1 row-start-2 self-start ${
            reverse ? "justify-self-end" : "justify-self-start"
          } w-[84%] sm:w-[72%] lg:self-auto lg:justify-self-auto lg:w-auto ${summaryOffset} transition-[margin] duration-300 ease-out`}
        >
          <div
            className={`bg-white/80 backdrop-blur-md border border-white/90 rounded-2xl p-4 sm:p-5 lg:p-7 shadow-2xl shadow-black/50 dark:bg-[#071629]/70 dark:border-white/10 transition-[margin] duration-300 ease-out ${overlap}`}
          >
            <p className="text-slate-600 dark:text-slate-300/95 text-sm sm:text-base lg:text-lg leading-relaxed">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Tech stack pills + action links */}
        <div className="col-start-1 row-start-3 mt-1 flex flex-col gap-5 lg:mt-0">
          <ul className="flex flex-wrap gap-2.5">
            {project.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-brand/30 hover:bg-white hover:text-brand dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/10 dark:hover:bg-white/10 dark:hover:text-white lg:px-3 lg:py-1.5 lg:text-xs"
              >
                {t}
              </li>
            ))}
          </ul>

          {/* Action links */}
          <div className="flex flex-wrap items-center gap-5 lg:gap-4">
            <Link
              href={`/projects/${project.slug}`}
              className={actionLink}
            >
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              <span className="hidden lg:inline">View</span>
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={actionLink}
                aria-label={labels.liveLabel}
              >
                <ArrowUpRight
                  className="w-6 h-6 lg:w-4 lg:h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span className="hidden lg:inline">{labels.liveLabel}</span>
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={actionLink}
                aria-label={labels.sourceLabel}
              >
                <Github className="w-6 h-6 lg:w-4 lg:h-4" aria-hidden="true" />
                <span className="hidden lg:inline">{labels.sourceLabel}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Image — clickable link to the project page */}
      <Link
        href={`/projects/${project.slug}`}
        className={`block col-start-1 row-start-2 self-start lg:row-start-1 ${imagePlacement}`}
      >
        <div
          className="relative w-full cursor-pointer lg:cursor-default"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") {
              setHovered(false);
              setTapped(false);
            }
          }}
        >
        {/* Browser-style frame — rises above the summary box when active */}
        <div
          className={`relative rounded-2xl overflow-hidden border border-black/10 bg-white/80 transition-[transform,box-shadow] duration-300 ease-out dark:border-white/10 dark:bg-[#0b141f] ${
            active
              ? "z-20 scale-[1.02] shadow-[0_24px_70px_-18px_rgba(100,230,214,0.35)]"
              : "shadow-2xl shadow-black/60"
          }`}
        >
          {/* Browser chrome: traffic-light dots + address bar */}
          <div className="flex items-center gap-2 px-4 h-9 bg-slate-100/90 border-b border-black/10 dark:bg-[#0f1a26] dark:border-white/10">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <div className="ml-3 flex-1 h-4 rounded-md bg-black/[0.05] border border-black/5 dark:bg-white/[0.06] dark:border-white/5" />
          </div>

          {/* Screenshot */}
          <div className="relative aspect-[16/9]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width:1024px) 50vw, (min-width:768px) 60vw, 92vw"
              className="object-cover"
              unoptimized={project.image.endsWith(".svg")}
              priority
            />
            {/* Subtle tint to sit in the theme */}
            <div className="absolute inset-0 bg-[#071629]/10 dark:bg-[#071629]/20 pointer-events-none" />
            {/* Hairline inner border so the image edge reads as glass */}
            <div className="absolute inset-0 rounded-b-2xl ring-1 ring-inset ring-black/5 dark:ring-white/5 pointer-events-none" />
          </div>
        </div>

        {/* Soft glow underneath the frame — matches the reference's ambience */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -inset-y-4 -z-10 rounded-[28px] bg-[#64E6D6]/10 blur-2xl opacity-60"
        />
      </div>
      </Link>
    </section>
  );
}
