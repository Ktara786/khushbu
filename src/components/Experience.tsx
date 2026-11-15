import { Reveal } from "./Motion";
import { SectionHeader } from "./SectionHeader";
import type { Portfolio } from "@/types/portfolio";

export function Experience({ data }: { data: Portfolio["experience"] }) {
  return (
    <section id={data.id} className="panel">
      <Reveal><SectionHeader data={data} /></Reveal>
      <ol className="relative mt-8 space-y-5 border-l-2 border-accent/40 pl-6 sm:pl-8">
        {data.items.map((e, i) => (
          <li key={`${e.role}-${i}`} className="relative">
            <span className="absolute -left-[2.15rem] top-6 h-3.5 w-3.5 rounded-full border-4 border-canvas bg-brand shadow-glass sm:-left-[2.65rem]" aria-hidden="true" />
            <Reveal delay={i * 0.08}>
              <div className="tile p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold">{e.role}</h3>
                  <p className="text-sm text-muted">{e.period}</p>
                </div>
                <p className="mt-1 text-sm text-brand">{e.company} · {e.type}</p>
                <ul className="mt-4 space-y-2 text-sm text-muted">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
