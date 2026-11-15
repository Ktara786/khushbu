import { Reveal } from "./Motion";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import type { Portfolio } from "@/types/portfolio";

export function Process({ data }: { data: Portfolio["process"] }) {
  return (
    <section id={data.id} className="panel">
      <Reveal><SectionHeader data={data} /></Reveal>
      <ol className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <span className="absolute left-[10%] right-[10%] top-[3.1rem] hidden h-px bg-gradient-to-r from-transparent via-accent to-transparent lg:block" aria-hidden="true" />
        {data.steps.map((s, i) => (
          <li key={s.step}>
            <Reveal delay={i * 0.08} className="h-full">
              <div className="tile relative h-full p-5 transition duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-brand shadow-glass dark:bg-white/10 dark:text-accent dark:shadow-none"><Icon name={s.icon} size={20} /></span>
                  <span className="text-2xl font-semibold text-accent">{s.step}</span>
                </div>
                <h3 className="mt-4 font-semibold leading-snug">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
