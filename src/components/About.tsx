import { Reveal } from "./Motion";
import { Icon } from "./Icon";
import type { Portfolio } from "@/types/portfolio";

export function About({ data }: { data: Portfolio["about"] }) {
  const [lead, ...body] = data.paragraphs;

  return (
    <section id={data.id} aria-labelledby="about-title" className="relative isolate">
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
            <h2
              id="about-title"
              className="mt-2.5 text-3xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-4xl"
            >
              {data.title}
            </h2>
            <span
              aria-hidden="true"
              className="mt-5 block h-px w-28 bg-gradient-to-r from-[#0f766e]/70 via-[#0d9488]/40 to-transparent dark:from-[#64E6D6]/70 dark:via-[#64E6D6]/35"
            />
          </header>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#0f766e]/30 to-transparent dark:via-[#64E6D6]/40"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(closest-side,rgba(100,230,214,0.14),transparent)] dark:bg-[radial-gradient(closest-side,rgba(100,230,214,0.18),transparent)]"
            />

            <div className="relative space-y-4">
              {lead && (
                <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100 sm:text-[1.0625rem]">
                  {lead}
                </p>
              )}
              {body.map((p) => (
                <p
                  key={p}
                  className="text-sm leading-relaxed text-slate-600 dark:text-slate-300/80 sm:text-[0.95rem]"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {data.cards.map((card, index) => (
          <li key={card.title} className="min-w-0 list-none">
            <Reveal delay={index * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-900/[0.07] bg-white/70 px-4 py-4 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#0f766e]/25 hover:shadow-[0_18px_40px_-22px_rgba(15,118,110,0.35)] dark:border-white/[0.08] dark:bg-[#071629]/55 dark:shadow-[0_16px_40px_-28px_rgba(0,0,0,0.9)] dark:hover:border-[#64E6D6]/25 dark:hover:bg-[#071629]/75 dark:hover:shadow-[0_20px_50px_-24px_rgba(100,230,214,0.25)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full bg-transparent blur-2xl transition-colors duration-300 group-hover:bg-[#64E6D6]/15 dark:group-hover:bg-[#64E6D6]/20"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#0f766e]/30 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100 dark:via-[#64E6D6]/40"
                />

                <div className="relative flex items-start justify-between gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#0f766e]/15 bg-[#0f766e]/[0.07] text-[#0f766e] transition-colors duration-300 group-hover:border-[#0f766e]/25 group-hover:bg-[#0f766e]/10 dark:border-[#64E6D6]/20 dark:bg-[#64E6D6]/[0.08] dark:text-[#64E6D6]">
                    <Icon name={card.icon} size={19} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#0f766e] dark:text-[#64E6D6]/85"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative mt-4 flex-1">
                  <h3 className="text-base font-semibold leading-snug tracking-tight text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/75">
                    {card.text}
                  </p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
