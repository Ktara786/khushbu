import { Reveal } from "./Motion";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import type { Portfolio } from "@/types/portfolio";

export function About({ data }: { data: Portfolio["about"] }) {
  return (
    <section id={data.id} aria-labelledby="about-title" className="panel">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal><SectionHeader data={data} /></Reveal>
        <Reveal delay={0.1} className="space-y-4 leading-relaxed text-muted">
          {data.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
      </div>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {data.cards.map((c, i) => (
          <li key={c.title} className="list-none">
            <Reveal delay={i * 0.08} className="h-full">
            <div className="tile h-full p-5 transition duration-300 hover:-translate-y-1">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/25 text-brand"><Icon name={c.icon} size={22} /></span>
              <h3 className="mt-4 font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.text}</p>
            </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
