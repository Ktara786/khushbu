"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Github, Globe, Type, Monitor, Code, CheckCircle } from "lucide-react";
import { Reveal } from "@/components/Motion";
import type { Portfolio } from "@/types/portfolio";

type Props = {
  project: Portfolio["projects"]["items"][number];
  labels: Portfolio["projects"]["labels"];
  backLabel: string;
};

/** Accent color per technology for the compact chips. */
function techColor(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("next")) return "border-cyan-400/35 text-cyan-400";
  if (n.includes("react")) return "border-blue-400/35 text-blue-400";
  if (n.includes("typescript")) return "border-blue-300/35 text-blue-300";
  if (n.includes("medusa")) return "border-violet-400/35 text-violet-400";
  if (n.includes("tailwind")) return "border-cyan-300/35 text-cyan-300";
  if (n.includes("rest") || n.includes("api")) return "border-slate-400/35 text-slate-400";
  if (n.includes("graphql")) return "border-pink-400/35 text-pink-400";
  if (n.includes("supabase")) return "border-green-400/35 text-green-400";
  if (n.includes("shopify")) return "border-green-500/35 text-green-400";
  if (n.includes("hydrogen")) return "border-emerald-400/35 text-emerald-400";
  return "border-slate-500/35 text-slate-400";
}

export default function ProjectDetails({ project, labels, backLabel }: Props) {
  return (
    <div className="relative z-0">
      {/* Ambient background decorations (behind all content) */}
      <div className="project-ambient" aria-hidden="true" />
      <div className="pointer-events-none" aria-hidden="true">
        {/* Orbital rings */}
        <div className="orbit-ring slow w-96 h-96 top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-50" />
        <div className="orbit-ring medium purple w-80 h-80 top-1/4 left-1/12 -translate-x-1/2 opacity-60" style={{ animationDelay: "-6s" }} />
        <div className="orbit-ring fast w-64 h-64 top-1/2 right-1/6 -translate-x-1/2 opacity-40" style={{ animationDelay: "-3s" }} />

        {/* Floating particles */}
        <div className="particle w-2 h-2 top-20 left-20" style={{ animationDelay: "0s", animationDuration: "7s" }} />
        <div className="particle w-1.5 h-1.5 top-1/3 left-4/5" style={{ animationDelay: "2s", animationDuration: "9s" }} />
        <div className="particle w-2 h-2 top-3/4 left-1/3" style={{ animationDelay: "4s", animationDuration: "8s" }} />
        <div className="particle w-1 h-1 top-1/5 left-1/2" style={{ animationDelay: "1s", animationDuration: "6s" }} />
        <div className="particle w-2.5 h-2.5 top-4/5 left-3/4" style={{ animationDelay: "3s", animationDuration: "10s" }} />

        {/* Diamond-inspired visual near the lower part */}
        <div className="diamond bottom-1/4 left-1/4" />
        <div className="diamond bottom-1/3 right-1/6" style={{ width: "90px", height: "90px", opacity: 0.35, animationDelay: "-2s" }} />
      </div>

      <main id="main" className="relative z-10 mx-auto w-[calc(100%-1.5rem)] max-w-6xl space-y-2 pt-6 pb-24">
        {/* Project Header */}
        <header className="space-y-4">
          <Reveal className="flex items-center gap-2">
            <Link
              href="/#projects"
              className="glass-surface px-4 py-2 rounded-full text-sm font-medium text-ink dark:text-slate-200 hover:bg-white/10 dark:hover:bg-white/5 transition-colors"
              aria-label="Back to all projects"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span className="ml-1">{backLabel ?? "Back to all projects"}</span>
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-2">
            <span className="proj-eyebrow">Featured Project</span>
            <h1 className="proj-title">{project.title}</h1>
            <p className="proj-desc">{project.summary}</p>
          </Reveal>

          <Reveal delay={0.16} className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 px-5 py-2.5 text-sm font-semibold text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:bg-cyan-500/20 hover:border-cyan-400/35 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <Globe size={16} aria-hidden="true" /> View Live Project
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold border border-white/10 bg-white/5 text-ink dark:text-slate-200 hover:bg-white/10 dark:hover:bg-white/5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              >
                <Github size={16} aria-hidden="true" /> Source Code
              </a>
            )}
          </Reveal>
        </header>

        {/* Project Preview */}
        <section className="mt-16">
          <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start lg:gap-8">
            <div className="preview-wrap relative group">
              <div className="browser-frame">
                <div className="browser-chrome">
                  <span className="traffic-light tl-red" aria-hidden="true" />
                  <span className="traffic-light tl-yellow" aria-hidden="true" />
                  <span className="traffic-light tl-green" aria-hidden="true" />
                  <div className="address-bar" aria-hidden="true" />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#050a14]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width:1024px) 640px, 92vw"
                    className="object-contain"
                    unoptimized={project.image.endsWith(".svg")}
                    priority
                  />
                  <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/5 pointer-events-none" />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -inset-y-6 -z-10 rounded-[32px] bg-cyan-500/10 blur-[100px] opacity-50 group-hover:opacity-70 transition-opacity duration-500"
              />
            </div>

            <aside className="tech-floating-panel flex flex-col gap-4 self-start lg:self-start">
              <div className="flex items-center gap-2">
                <Monitor size={18} className="text-cyan-400" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-ink dark:text-slate-100">Technology Stack</h3>
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
                The headless e-commerce platform is built on a modern, composable stack optimized for flexible product experiences and performant storefronts.
              </p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {project.detail.stack.map((s) => (
                  <li key={s} className={`tech-chip ${techColor(s)}`} aria-label={s}>
                    {s}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* Overview & My Role */}
        <section className="mt-20">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6">
              <Reveal className="flex items-center gap-2">
                <Type size={18} className="text-cyan-400" aria-hidden="true" />
                <h2 className="text-xl font-semibold text-ink dark:text-white">{labels.overview}</h2>
              </Reveal>
              <p className="text-lg text-muted dark:text-slate-300 leading-relaxed">
                {project.detail.overview}
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <Reveal delay={0.08} className="flex items-center gap-2">
                  <Code size={18} className="text-violet-400" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-ink dark:text-white">{labels.role}</h3>
                </Reveal>
                <p className="text-sm text-muted dark:text-slate-300 leading-relaxed">
                  {project.detail.role}
                </p>
              </div>

              {project.detail.status && (
                <div className="space-y-2">
                  <Reveal delay={0.12} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-ink dark:text-white">{labels.status}</h3>
                  </Reveal>
                  <p className="text-sm text-muted dark:text-slate-300">{project.detail.status}</p>
                </div>
              )}

              <div className="space-y-3">
                <Reveal delay={0.16} className="flex items-center gap-2">
                  <Code size={18} className="text-slate-400" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-ink dark:text-white">{labels.stack}</h3>
                </Reveal>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((s) => (
                    <li key={s} className={`tech-chip ${techColor(s)}`}>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="mt-24">
          <Reveal className="flex items-center gap-2">
            <CheckCircle size={20} className="text-cyan-400" aria-hidden="true" />
            <h2 className="text-xl font-semibold text-ink dark:text-white">{labels.highlights}</h2>
          </Reveal>
          <ul className="mt-6 space-y-4 divide-y divide-white/5 dark:divide-white/5">
            {project.detail.highlights.map((h, i) => (
              <li key={i} className="group">
                <Reveal delay={i * 0.06} className="flex gap-4 py-3 items-start">
                  <div className="flex-shrink-0 mt-1 relative">
                    <div className="feature-marker" />
                    <div className="absolute -inset-0.5 bg-cyan-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" aria-hidden="true" />
                  </div>
                  <p className="text-sm text-muted dark:text-slate-300 leading-relaxed">{h}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
