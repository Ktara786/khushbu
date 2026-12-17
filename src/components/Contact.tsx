import { Download, Mail } from "lucide-react";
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

      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <Reveal>
          <header className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0f766e] dark:text-[#64E6D6] sm:text-[13px]">
              {data.eyebrow}
            </p>
            <h2 id="contact-title" className="mt-2.5 text-3xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {data.title}
            </h2>
            <span
              aria-hidden="true"
              className="mt-5 block h-px w-28 bg-gradient-to-r from-[#0f766e]/70 via-[#0d9488]/40 to-transparent dark:from-[#64E6D6]/70 dark:via-[#64E6D6]/35"
            />
            {data.description && (
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300/80 sm:text-base">
                {data.description}
              </p>
            )}
          </header>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="space-y-3">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group relative flex min-h-12 items-center gap-3 rounded-2xl border border-slate-900/[0.06] bg-white/70 px-4 py-3 transition duration-300 hover:-translate-y-0.5 hover:border-[#0f766e]/25 hover:bg-white hover:shadow-[0_10px_24px_-10px_rgba(15,118,110,0.25)] dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-white dark:hover:border-[#64E6D6]/25 dark:hover:bg-white/[0.07] dark:hover:shadow-[0_10px_28px_-10px_rgba(100,230,214,0.25)]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#0f766e]/15 bg-[#0f766e]/[0.07] text-[#0f766e] transition-colors duration-300 group-hover:border-[#0f766e]/25 group-hover:bg-[#0f766e]/10 dark:border-[#64E6D6]/20 dark:bg-[#64E6D6]/[0.08] dark:text-[#64E6D6]">
                    <Icon name={s.icon} size={18} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">{s.label}</span>
                    <span className="break-all font-medium text-slate-900 dark:text-white group-hover:text-[#0f766e] dark:group-hover:text-[#64E6D6]">
                      {s.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <div className="mt-12 grid gap-8 sm:gap-10 lg:mt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div className="tile h-full p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                {data.emailCta.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300/80 sm:text-base">
                {data.emailCta.text}
              </p>
            </div>
          </div>
          <div className="tile flex h-full flex-col justify-center gap-4 p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={emailHref} className="btn-primary w-full sm:w-auto min-h-11">
                {data.emailCta.label} <Mail size={16} aria-hidden="true" />
              </a>
              {data.resume.url && (
                <a href={data.resume.url} download className="btn-secondary w-full sm:w-auto min-h-11">
                  {data.resume.label} <Download size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
