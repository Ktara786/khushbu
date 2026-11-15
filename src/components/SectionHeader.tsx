import type { SectionIntro } from "@/types/portfolio";

export function SectionHeader({ data, className = "" }: { data: SectionIntro; className?: string }) {
  return (
    <header className={`max-w-2xl ${className}`}>
      <p className="eyebrow">{data.eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{data.title}</h2>
      {data.description && <p className="mt-3 text-muted">{data.description}</p>}
    </header>
  );
}
