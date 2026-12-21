"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Layers,
  User,
  CheckCircle2,
  CircleDot,
} from "lucide-react";
import { Reveal } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { SocialLinks } from "@/components/SocialLinks";
import { Footer } from "@/components/Footer";
import { portfolio as d } from "@/data";
import type { Portfolio } from "@/types/portfolio";

type Props = {
  project: Portfolio["projects"]["items"][number];
  labels: Portfolio["projects"]["labels"];
  person: Portfolio["person"];
  navigation: Portfolio["navigation"];
};

/** Accent color per technology for compact chips. */
function techColor(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("next")) return "text-cyan-600 dark:text-cyan-300 bg-cyan-400/10";
  if (n.includes("react")) return "text-blue-600 dark:text-blue-300 bg-blue-400/10";
  if (n.includes("typescript")) return "text-blue-500 dark:text-blue-200 bg-blue-300/10";
  if (n.includes("medusa")) return "text-violet-600 dark:text-violet-300 bg-violet-400/10";
  if (n.includes("tailwind")) return "text-cyan-500 dark:text-cyan-200 bg-cyan-300/10";
  if (n.includes("rest") || n.includes("api")) return "text-slate-600 dark:text-slate-300 bg-slate-400/10";
  if (n.includes("graphql")) return "text-pink-600 dark:text-pink-300 bg-pink-400/10";
  if (n.includes("supabase")) return "text-green-600 dark:text-green-300 bg-green-400/10";
  if (n.includes("postgres") || n.includes("postgresql")) return "text-emerald-600 dark:text-emerald-300 bg-emerald-400/10";
  if (n.includes("shopify")) return "text-green-600 dark:text-green-300 bg-green-500/10";
  if (n.includes("hydrogen")) return "text-emerald-600 dark:text-emerald-300 bg-emerald-400/10";
  return "text-slate-600 dark:text-slate-400 bg-slate-500/10";
}

export default function ProjectDetails({
  project,
  labels,
  person,
  navigation,
}: Props) {
  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050810] dark:text-slate-100">
      {/* Ambient gradient */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-violet-500/10 blur-[140px]" />
      </div>

      <Navbar person={person} navigation={navigation} />

      {/* Vertical social links */}
      <div className="hidden lg:flex fixed left-0 top-0 bottom-0 z-20 flex flex-col items-center px-3">
        <SocialLinks variant="desktop" />
      </div>

      <main className="relative z-10 mx-auto max-w-5xl px-6 pt-28 pb-24">
        {/* ===== Header ===== */}
        <header className="mb-16 space-y-6">
          <Reveal delay={0.08} className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-start space-y-0 lg:space-y-0 lg:space-x-4 mb-2 lg:mb-0">
              <Link
                href="/#projects"
                className="text-slate-600 transition-all hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                <ArrowLeft size={24} aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                Featured Project
              </span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-ink dark:text-white sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted dark:text-slate-400">
              {project.summary}
            </p>
          </Reveal>

          {project.liveUrl && (
            <Reveal delay={0.16}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_4px_20px_rgba(34,211,238,0.25)] transition-all hover:bg-cyan-300 hover:shadow-[0_6px_30px_rgba(34,211,238,0.4)]"
              >
                View Live Project
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          )}
        </header>

        {/* ===== Preview Image ===== */}
        <Reveal delay={0.2} className="mb-20">
          <div className="group relative overflow-hidden rounded-2xl bg-white p-2 shadow-lg shadow-slate-900/5 dark:bg-white/[0.03] dark:shadow-black/30">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-[#050a14]">
              <Image
                src={project.image || "/image/placeholder-project.png"}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 960px, 92vw"
                className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                unoptimized={project.image?.endsWith(".svg")}
                priority
              />
            </div>
          </div>
        </Reveal>

        {/* ===== Overview + Role ===== */}
        <section className="mb-20 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="h-full rounded-2xl bg-white p-7 shadow-lg shadow-slate-900/5 dark:bg-white/[0.03] dark:shadow-black/30">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-600 dark:text-cyan-400">
                  <Layers size={18} aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-ink dark:text-white">
                  {labels.overview}
                </h2>
              </div>
              <p className="text-base leading-relaxed text-muted dark:text-slate-300">
                {project.detail.overview}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-2">
            <div className="h-full rounded-2xl bg-white p-7 shadow-lg shadow-slate-900/5 dark:bg-white/[0.03] dark:shadow-black/30">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-400/10 text-violet-600 dark:text-violet-400">
                  <User size={18} aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-ink dark:text-white">
                  {labels.role}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted dark:text-slate-300">
                {project.detail.role}
              </p>

              {project.detail.status && (
                <div className="mt-6 flex items-center gap-2 border-t border-slate-200/70 pt-5 dark:border-white/5">
                  <CircleDot size={14} className="text-green-500 dark:text-green-400" aria-hidden="true" />
                  <span className="text-xs font-medium uppercase tracking-wider text-muted dark:text-slate-400">
                    {labels.status}:
                  </span>
                  <span className="text-sm text-green-600 dark:text-green-300">
                    {project.detail.status}
                  </span>
                </div>
              )}
            </div>
          </Reveal>
        </section>

        {/* ===== Tech Stack ===== */}
        <section className="mb-20">
          <Reveal>
            <div className="rounded-2xl bg-white p-7 shadow-lg shadow-slate-900/5 dark:bg-white/[0.03] dark:shadow-black/30">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-400/10 text-blue-600 dark:text-blue-400">
                  <Layers size={18} aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-ink dark:text-white">
                  {labels.stack}
                </h2>
              </div>
              <ul className="flex flex-wrap gap-2">
                {project.detail.stack.map((s) => (
                  <li
                    key={s}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${techColor(s)}`}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* ===== Highlights ===== */}
        <section>
          <Reveal className="mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={18} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-ink dark:text-white">
                {labels.highlights}
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {project.detail.highlights.map((h, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="group flex gap-3.5 rounded-xl bg-white p-5 shadow-sm shadow-slate-900/5 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-slate-900/10 dark:bg-white/[0.03] dark:shadow-black/20 dark:hover:bg-white/[0.05] dark:hover:shadow-black/40">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-600 dark:text-cyan-400">
                    <CheckCircle2 size={13} aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed text-muted dark:text-slate-300">
                    {h}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <Footer text={d.footer.text} />
    </div>
  );
}