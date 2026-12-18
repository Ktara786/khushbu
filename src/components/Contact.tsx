import { ArrowRight, Download, Mail } from "lucide-react";
import { Reveal } from "./Motion";
import { Icon } from "./Icon";
import type { Portfolio } from "@/types/portfolio";

export function Contact({ data, social }: { data: Portfolio["contact"]; social: Portfolio["social"] }) {
  const emailHref = social.find((s) => s.label === "Email")?.href ?? "mailto:";

  return (
    <section id={data.id} aria-labelledby="contact-title" className="relative isolate">
      {/* Soft ambient lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(100,230,214,0.10),transparent)] dark:bg-[radial-gradient(closest-side,rgba(100,230,214,0.15),transparent)]" />
        <div className="absolute bottom-0 right-[6%] h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.06),transparent)] dark:bg-[radial-gradient(closest-side,rgba(56,189,248,0.09),transparent)]" />
      </div>

      <div className="grid items-center justify-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Centered minimal content */}
        <div className="lg:col-span-2 lg:max-w-2xl lg:mx-auto">
          <Reveal>
            <header className="text-center">
              <div className="flex items-center justify-center gap-4">
                <span className="h-[1px] flex-1 bg-[0f766e]/30 dark:bg-[#64E6D6]/20" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#0f766e] dark:text-[#64E6D6]">
                  {data.eyebrow}
                </p>
                <span className="h-[1px] flex-1 bg-[0f766e]/30 dark:bg-[#64E6D6]/20" />
              </div>
              <h1 id="contact-title" className="mt-5 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                {data.title}
              </h1>
              {data.description && (
                <p className="mt-5 max-w-xl mx-auto text-sm leading-relaxed text-slate-600 dark:text-slate-300/80 sm:text-base">
                  {data.description}
                </p>
              )}
            </header>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center sm:gap-3">
              <a
                href={emailHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#0f766e]/40 bg-transparent px-6 py-2.5 text-sm font-medium text-[#0f766e] transition-colors hover:bg-[#0f766e] hover:text-white dark:border-[#64E6D6]/40 dark:text-[#64E6D6] dark:hover:bg-[#64E6D6] dark:hover:text-[#04141a]"
              >
                {data.emailCta.label} <ArrowRight size={16} aria-hidden="true" />
              </a>
              {data.resume.url && (
                <a
                  href={data.resume.url}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-slate-900/[0.1] bg-transparent px-6 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:border-brand hover:text-brand dark:border-white/[0.08] dark:text-slate-400 dark:hover:border-white/10 dark:hover:text-white"
                >
                  {data.resume.label} <Download size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom divider line */}
      <Reveal delay={0.2}>
        <div className="mt-20 flex items-center justify-center gap-3">
          <span className="h-[1px] w-24 bg-[0f766e]/30 dark:bg-[#64E6D6]/20" />
          <span className="h-[1px] w-24 bg-[0f766e]/30 dark:bg-[#64E6D6]/20" />
        </div>
      </Reveal>
    </section>
  );
}
