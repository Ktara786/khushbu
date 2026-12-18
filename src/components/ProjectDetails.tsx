"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Github, Linkedin, Twitter, Mail, Monitor, Type, Code, CheckCircle } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { portfolio as d } from "@/data";
import type { Portfolio } from "@/types/portfolio";
import { Footer } from "@/components/Footer";

type Props = {
  project: Portfolio["projects"]["items"][number];
  labels: Portfolio["projects"]["labels"];
  backLabel: string;
  person: Portfolio["person"];
  navigation: Portfolio["navigation"];
};

/** Accent color per technology for the compact chips. */
function techColor(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("next")) return "border-cyan-400/35 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.40)]";
  if (n.includes("react")) return "border-blue-400/35 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.40)]";
  if (n.includes("typescript")) return "border-blue-300/35 text-blue-300 shadow-[0_0_10px_rgba(59,130,246,0.35)]";
  if (n.includes("medusa")) return "border-violet-400/35 text-violet-400 shadow-[0_0_10px_rgba(168,85,247,0.40)]";
  if (n.includes("tailwind")) return "border-cyan-300/35 text-cyan-300";
  if (n.includes("rest") || n.includes("api")) return "border-slate-400/35 text-slate-400";
  if (n.includes("graphql")) return "border-pink-400/35 text-pink-400";
  if (n.includes("supabase")) return "border-green-400/35 text-green-400";
  if (n.includes("postgres") || n.includes("postgresql")) return "border-emerald-400/35 text-emerald-400";
  if (n.includes("shopify")) return "border-green-500/35 text-green-400";
  if (n.includes("hydrogen")) return "border-emerald-400/35 text-emerald-400";
  return "border-slate-500/35 text-slate-400";
}

/** Project-specific decorative symbol — ring for the jewellery project. */
function ProjectSymbol() {
  return (
    <div className="project-symbol" aria-hidden="true">
      <svg width="260" height="260" viewBox="0 0 260 260" fill="none">
        <defs>
          <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#22d3ee" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
          <filter id="ringBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        {/* Ring band */}
        <circle cx="130" cy="130" r="86" fill="none" stroke="url(#ringGlow)" strokeWidth="22" strokeLinecap="round" filter="url(#ringBlur)" />
        <circle cx="130" cy="130" r="86" fill="none" stroke="#1e293b" strokeWidth="4" />
        <circle cx="130" cy="130" r="78" fill="none" stroke="rgba(34,211,238,0.25)" strokeWidth="1" />
        {/* Diamond (gem) */}
        <path d="M130 72 L158 100 L130 124 L102 100 Z" fill="#22d3ee" filter="url(#ringBlur)" />
        <path d="M130 72 L158 100 L130 124 L102 100 Z" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
        {/* Diamond highlight */}
        <path d="M124 86 L130 94 L136 86 L130 78 Z" fill="#fff" fillOpacity="0.7" />
        {/* Orbit around symbol */}
        <circle cx="130" cy="130" r="132" fill="none" stroke="rgba(34,211,238,0.10)" strokeWidth="1" />
        <circle cx="130" cy="130" r="132" fill="none" stroke="rgba(34,211,238,0.10)" strokeWidth="1" style={{ animation: "spin 20s linear infinite" }} />
      </svg>
    </div>
  );
}

export default function ProjectDetails({ project, labels, backLabel, person, navigation }: Props) {
  return (
    <div className="relative z-0 min-h-[100vh]">
      {/* Navbar (full width, sticky) */}
      <Navbar person={person} navigation={navigation} />

      {/* Left vertical social bar */}
      <aside className="project-social-bar" aria-label="Social">
        <a href="https://github.com/Ktara786" target="_blank" rel="noopener noreferrer" title="GitHub">
          <Github size={18} aria-hidden="true" />
        </a>
        <a href="https://www.linkedin.com/in/khushbutara-shaikh-51645627a" target="_blank" rel="noopener noreferrer" title="LinkedIn">
          <Linkedin size={18} aria-hidden="true" />
        </a>
        <a href="#" title="X">
          <Twitter size={18} aria-hidden="true" />
        </a>
        <a href="mailto:khushbutarashekh3@gmail.com" title="Email">
          <Mail size={18} aria-hidden="true" />
        </a>
      </aside>

      {/* Ambient background decorations */}
      <div className="project-ambient" aria-hidden="true" />
      <div className="pointer-events-none" aria-hidden="true">
        <div className="orbit-ring slow w-96 h-96 top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40" />
        <div className="orbit-ring medium purple w-80 h-80 top-1/6 left-1/10 -translate-x-1/2 opacity-50" style={{ animationDelay: "-6s" }} />
        <div className="orbit-ring fast w-64 h-64 top-1/2 right-1/5 -translate-x-1/2 opacity-35" style={{ animationDelay: "-3s" }} />

        <div className="particle w-2 h-2 top-20 left-20" style={{ animationDelay: "0s", animationDuration: "7s" }} />
        <div className="particle w-1.5 h-1.5 top-1/3 left-4/5" style={{ animationDelay: "2s", animationDuration: "9s" }} />
        <div className="particle w-2 h-2 top-3/4 left-1/3" style={{ animationDelay: "4s", animationDuration: "8s" }} />
        <div className="particle w-1 h-1 top-1/5 left-1/2" style={{ animationDelay: "1s", animationDuration: "6s" }} />
        <div className="particle w-2.5 h-2.5 top-4/5 left-3/4" style={{ animationDelay: "3s", animationDuration: "10s" }} />

        {/* Project-specific symbol — jewellery ring (placeholders for other projects) */}
        <ProjectSymbol />

        {/* Planet sphere bottom-right */}
        <div className="project-planet" />

        <div className="diamond bottom-1/4 left-1/4" />
        <div className="diamond bottom-1/3 right-1/6" style={{ width: "90px", height: "90px", opacity: 0.35, animationDelay: "-2s" }} />
      </div>

      <main id="main" className="relative z-10 mx-auto w-[calc(100%-1.5rem)] max-w-6xl pt-24 pb-32 space-y-16">

        {/* ===== Project Header ===== */}
        <header className="space-y-5">
          <Reveal className="flex items-center gap-2">
            <Link
              href="/#projects"
              className="glass-surface px-4 py-2 rounded-full text-sm font-medium text-ink dark:text-slate-200 hover:bg-white/10 dark:hover:bg-white/5 transition-colors inline-flex items-center"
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

          <Reveal delay={0.16} className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-view-live"
              >
                View Live Project <span className="block text-[11px] font-normal opacity-70 ml-1 mt-0.5">→</span>
              </a>
            )}
          </Reveal>
        </header>

        {/* ===== Project Preview (image layout: laptop + phone + tech stack) ===== */}
        <section>
          <Reveal delay={0.2} className="preview-grid">
            {/* Left: laptop + mobile preview stacked */}
            <div className="flex flex-col gap-20">
              <div className="preview-lift group relative">
                <div className="preview-frame">
                  <div className="preview-chrome">
                    <span className="preview-light red" aria-hidden="true" />
                    <span className="preview-light yellow" aria-hidden="true" />
                    <span className="preview-light green" aria-hidden="true" />
                    <div className="preview-address" aria-hidden="true" />
                  </div>
                  <div className="relative aspect-video overflow-hidden bg-[#050a14]">
                    {/*
                      PLACEHOLDER — replace src with your actual image path,
                      e.g. `/image/${project.slug}-preview.png`
                    */}
                    <Image
                      src={project.image || "/image/placeholder-project.png"}
                      alt={project.imageAlt}
                      fill
                      sizes="(min-width:1024px) 640px, 92vw"
                      className="object-contain"
                      unoptimized={project.image?.endsWith(".svg")}
                      priority
                    />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5 pointer-events-none" />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 -inset-y-8 -z-10 rounded-[40px] bg-cyan-500/10 blur-[90px] opacity-60 group-hover:opacity-90 transition-opacity duration-500"
                />
              </div>
            </div>

            {/* Right: floating tech stack panel */}
            <aside className="tech-floating-panel flex flex-col gap-4 self-start lg:self-start">
              <div className="flex items-center gap-2">
                <Monitor size={18} className="text-cyan-400" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-ink dark:text-slate-100">Technology Stack</h3>
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
                Composable headless stack built for flexible product experiences and performant storefronts.
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.detail.stack.map((s) => (
                  <li key={s} className={`detail-chip ${techColor(s)}`} aria-label={s}>
                    {s}
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </section>

        {/* ===== Overview & My Role (two-column) ===== */}
        <section>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left: Overview */}
            <div className="detail-panel space-y-6">
              <Reveal className="proj-section-head">
                <Type size={20} className="text-cyan-400" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-white">{labels.overview}</h2>
              </Reveal>
              <p className="text-lg text-slate-300 leading-relaxed">
                {project.detail.overview}
              </p>
            </div>

            {/* Right: My Role + Status + Tech */}
            <div className="detail-panel space-y-7">
              <div className="space-y-3">
                <Reveal delay={0.08} className="proj-section-head">
                  <Code size={20} className="text-violet-400" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-white">{labels.role}</h3>
                </Reveal>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.detail.role}
                </p>
              </div>

              {project.detail.status && (
                <div className="space-y-2">
                  <Reveal delay={0.12} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.7)]" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-white">{labels.status}</h3>
                  </Reveal>
                  <p className="text-sm text-slate-300">{project.detail.status}</p>
                </div>
              )}

              <div className="space-y-3">
                <Reveal delay={0.16} className="proj-section-head">
                  <Code size={20} className="text-slate-400" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-white">{labels.stack}</h3>
                </Reveal>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((s) => (
                    <li key={s} className={`detail-chip ${techColor(s)}`}>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===== What's Included ===== */}
        <section>
          <Reveal className="proj-section-head">
            <CheckCircle size={22} className="text-cyan-400" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-white">{labels.highlights}</h2>
          </Reveal>
          <ul className="space-y-5 divide-y divide-white/5 dark:divide-white/5">
            {project.detail.highlights.map((h, i) => (
              <li key={i} className="group relative pl-2">
                <Reveal delay={i * 0.05} className="flex gap-4 py-4 items-start">
                  <div className="flex-shrink-0 mt-2">
                    <div className="feature-dot" />
                    <div
                      className="absolute -inset-1.5 bg-cyan-500/25 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{h}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer text={d.footer.text} />
    </div>
  );
}