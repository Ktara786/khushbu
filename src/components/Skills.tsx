import { Reveal } from "./Motion";
import { SectionHeader } from "./SectionHeader";
import { TechLogo } from "./TechLogo";
import type { Portfolio } from "@/types/portfolio";

export function Skills({ data }: { data: Portfolio["skills"] }) {
  return (
    <section id={data.id} className="panel">
      <Reveal><SectionHeader data={data} /></Reveal>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {data.categories.map((cat, ci) => (
          <Reveal key={cat.name} delay={ci * 0.08}>
            <div className="tile h-full p-5">
              <h3 className="text-sm font-semibold text-brand">{cat.name}</h3>
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {cat.items.map((it) => (
                  <li key={it.name} className="group flex min-h-[4.5rem] flex-col items-center justify-center gap-2 rounded-xl bg-white/80 p-3 text-center text-xs transition duration-200 hover:-translate-y-1 hover:shadow-glass dark:bg-white/5 dark:hover:shadow-glass-dark">
                    <span className="transition-transform duration-200 group-hover:scale-110"><TechLogo item={it} /></span>
                    <span className="font-medium">{it.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
