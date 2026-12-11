import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Github, Globe } from "lucide-react";
import { Footer } from "@/components/Footer";
import { getProject, portfolio as d } from "@/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return d.projects.items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary, openGraph: { title: p.title, description: p.summary }, twitter: { title: p.title, description: p.summary } } : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const L = d.projects.labels;

  return (
    <>
      <main id="main" className="mx-auto w-[calc(100%-1.5rem)] max-w-5xl space-y-5 py-6">
        <Link href="/#projects" className="btn-ghost !min-h-11"><ArrowLeft size={16} aria-hidden="true" />{d.projects.backLabel}</Link>

        <article className="panel">
          <p className="text-sm font-medium text-brand">{p.category}</p>
          <h1 className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-muted">{p.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary"><Globe size={16} aria-hidden="true" />{d.projects.liveLabel}</a>}
            {p.sourceUrl && <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Github size={16} aria-hidden="true" />{d.projects.sourceLabel}</a>}
          </div>

          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[1.75rem] border border-white/90 shadow-float dark:border-white/10 dark:shadow-float-dark">
            <Image src={p.image} alt={p.imageAlt} fill priority unoptimized={p.image.endsWith(".svg")} sizes="(min-width:1024px) 960px, 92vw" className="object-contain" />
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-8">
              <section><h2 className="text-lg font-semibold">{L.overview}</h2><p className="mt-2 text-muted">{p.detail.overview}</p></section>
              <section>
                <h2 className="text-lg font-semibold">{L.highlights}</h2>
                <ul className="mt-3 space-y-2 text-muted">
                  {p.detail.highlights.map((h) => <li key={h} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />{h}</li>)}
                </ul>
              </section>
            </div>
            <aside className="tile space-y-6 self-start p-5">
              <section><h2 className="text-sm font-semibold text-brand">{L.role}</h2><p className="mt-1 text-sm text-muted">{p.detail.role}</p></section>
              {p.detail.status && <section><h2 className="text-sm font-semibold text-brand">{L.status}</h2><p className="mt-1 text-sm text-muted">{p.detail.status}</p></section>}
              <section>
                <h2 className="text-sm font-semibold text-brand">{L.stack}</h2>
                <ul className="mt-2 flex flex-wrap gap-2">{p.detail.stack.map((s) => <li key={s} className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-[#5b47b0]">{s}</li>)}</ul>
              </section>
            </aside>
          </div>
        </article>
      </main>
      <Footer text={d.footer.text} />
    </>
  );
}
