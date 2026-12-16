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
  const [imageHovered, setImageHovered] = useState(false);

  // Layout direction: normal = content left / image right, reversed mirrors it.
  const row = reverse ? "lg:flex-row-reverse" : "lg:flex-row";

  // The description box bleeds into the image column (only on lg+).
  // On mobile it stays contained. `isolation` keeps the negative margin
  // from affecting the flex layout maths.
  const overlap = reverse ? "lg:-ml-[26%]" : "lg:-mr-[26%]";

  // On image hover the summary slides back by the exact overlap amount
  // so the whole card becomes visible next to the image (only on lg+).
  const summaryShift = reverse
    ? "lg:translate-x-[26%]"
    : "lg:-translate-x-[26%]";

  return (
    <section
      className={`relative flex mb-[7.5rem] flex-col ${row} items-start gap-8 lg:gap-12`}
      aria-label={project.title}
    >
      {/* ───────────────────────── LEFT (content) ───────────────────────── */}
      <div className="flex-1 flex flex-col gap-5 min-w-0 w-full">
        {/* Eyebrow label */}
        <span className="text-brand dark:text-[#64E6D6] text-xs font-semibold uppercase tracking-[0.18em]">
          Featured Project
        </span>

        {/* Title – stretched link covers the whole card for keyboard/click */}
        <h2 className="text-ink dark:text-white text-2xl lg:text-3xl font-bold tracking-tight leading-[1.05]">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-block after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:focus-visible:ring-[#64E6D6] focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-offset-[#0b141f] rounded"
          >
            {project.title}
          </Link>
        </h2>

        {/* Overlapping description box */}
        <div
          className={`relative z-10 transition-transform duration-300 ease-out ${
            imageHovered ? summaryShift : ""
          }`}
        >
          <div
            className={`bg-white/80 backdrop-blur-md border border-white/90 rounded-2xl p-6 lg:p-7 shadow-2xl shadow-black/50 dark:bg-[#071629]/70 dark:border-white/10 ${overlap}`}
          >
            <p className="text-slate-600 dark:text-slate-300/95 text-base lg:text-lg leading-relaxed">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Tech stack pills */}
        <ul className="flex flex-wrap gap-2 lg:gap-2.5 mt-1">
          {project.tags.map((t) => (
            <li
              key={t}
              className="rounded-full border border-black/10 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-brand/30 hover:bg-white hover:text-brand dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/10 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {t}
            </li>
          ))}
        </ul>

        {/* Action links */}
        <div className="flex flex-wrap items-center gap-3 lg:gap-4 mt-1">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-xl border border-black/10 bg-white/70 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-brand/30 hover:bg-white hover:text-brand dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/10 dark:hover:bg-white/10 dark:hover:text-white"
              aria-label={labels.liveLabel}
            >
              <ArrowUpRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>{labels.liveLabel}</span>
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-xl border border-black/10 bg-white/70 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-brand/30 hover:bg-white hover:text-brand dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/10 dark:hover:bg-white/10 dark:hover:text-white"
              aria-label={labels.sourceLabel}
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>{labels.sourceLabel}</span>
            </a>
          )}
        </div>
      </div>

      {/* ───────────────────────── RIGHT (image) ───────────────────────── */}
      <div
        className="group/image flex-shrink-0 w-full lg:w-[54%] relative"
        onMouseEnter={() => setImageHovered(true)}
        onMouseLeave={() => setImageHovered(false)}
      >
        {/* Browser-style frame — rises above the summary box on hover */}
        <div className="relative rounded-2xl overflow-hidden border border-black/10 bg-white/80 shadow-2xl shadow-black/60 transition-[transform,box-shadow] duration-300 ease-out group-hover/image:z-20 group-hover/image:scale-[1.02] group-hover/image:shadow-[0_24px_70px_-18px_rgba(100,230,214,0.35)] dark:border-white/10 dark:bg-[#0b141f]">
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
          className="absolute -inset-4 -z-10 rounded-[28px] bg-[#64E6D6]/10 blur-2xl opacity-60"
        />
      </div>
    </section>
  );
}