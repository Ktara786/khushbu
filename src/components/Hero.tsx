import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Motion";
import { ResumeModal } from "./ResumeModal";
import type { Portfolio } from "@/types/portfolio";

export function Hero({
  person,
  hero,
}: {
  person: Portfolio["person"];
  hero: Portfolio["hero"];
}) {
  return (
    <section
      id={hero.id}
      aria-labelledby="hero-title"
      className="relative mt-4 isolate flex min-h-[520px] items-center overflow-hidden px-5 py-10 sm:min-h-[580px] sm:px-8 sm:py-12 lg:min-h-[660px] lg:px-12 lg:py-14 xl:px-16"
    >
      {/* Soft canvas fade keeps the centred text readable over the site-wide globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_62%_72%_at_50%_50%,rgba(245,245,250,0.82)_0%,rgba(245,245,250,0.46)_48%,rgba(245,245,250,0)_78%)] dark:bg-[radial-gradient(ellipse_62%_72%_at_50%_50%,rgba(15,15,26,0.86)_0%,rgba(15,15,26,0.5)_48%,rgba(15,15,26,0)_78%)]"
      />

      {/* Full-width, centred text overlay */}
      <div className="relative z-10 w-full text-center">
        <Reveal>
          <p className="flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#0f766e] dark:text-[#64E6D6] sm:text-[11px]">
            <span
              aria-hidden="true"
              className="h-px w-7 bg-gradient-to-r from-transparent via-[#0f766e]/60 to-[#0f766e] dark:via-[#64E6D6]/60 dark:to-[#64E6D6]"
            />
            {hero.greeting}
            <span
              aria-hidden="true"
              className="h-px w-7 bg-gradient-to-l from-transparent via-[#0f766e]/60 to-[#0f766e] dark:via-[#64E6D6]/60 dark:to-[#64E6D6]"
            />
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1
            id="hero-title"
            className="mt-4 w-full text-3xl font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-4xl md:text-5xl xl:text-[3.35rem]"
          >
            {person.name}
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-3 w-full bg-gradient-to-r from-[#0f766e] via-[#0d9488] to-[#2dd4bf] bg-clip-text text-xl font-semibold leading-snug tracking-tight text-transparent dark:from-[#64E6D6] dark:via-[#a7f3e8] dark:to-[#2dd4bf] sm:text-2xl lg:text-4xl">
            {person.title}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <p className="mt-4 w-full text-sm leading-relaxed text-muted sm:text-[15px]">
            {hero.description}
          </p>
        </Reveal>

        <Reveal delay={0.32} className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={hero.primaryCta.href}
            className="btn-primary min-h-11 w-full px-5 text-[13px] sm:w-auto"
          >
            {hero.primaryCta.label} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          {hero.resume.url && (
            <ResumeModal
              url={hero.resume.url}
              label={hero.resume.label}
              className="btn-secondary min-h-11 w-full px-5 text-[13px] !text-[#0f766e] dark:!text-[#64E6D6] sm:w-auto"
            />
          )}
        </Reveal>
      </div>
    </section>
  );
}
