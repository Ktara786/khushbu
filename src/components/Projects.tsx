import { Reveal } from "./Motion";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "./SectionHeader";
import type { Portfolio } from "@/types/portfolio";

export function Projects({ data }: { data: Portfolio["projects"] }) {
  return (
    <section id={data.id} className="panel">
      <Reveal><SectionHeader data={data} /></Reveal>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {data.items.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={i * 0.08} className="h-full"><ProjectCard project={p} labels={data} /></Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
