import { Reveal } from "./Motion";
import { SectionHeader } from "./SectionHeader";
import type { Portfolio } from "@/types/portfolio";

/** Renders only when genuine testimonials exist in portfolio.json. */
export function Testimonials({ data }: { data: Portfolio["testimonials"] }) {
  if (!data.items.length) return null;
  return (
    <section id={data.id} className="panel">
      <Reveal><SectionHeader data={data} /></Reveal>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {data.items.map((t) => (
          <li key={t.name} className="tile p-5">
            <blockquote className="text-sm leading-relaxed text-muted">“{t.quote}”</blockquote>
            <p className="mt-4 text-sm font-semibold">{t.name}</p>
            <p className="text-xs text-muted">{t.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
