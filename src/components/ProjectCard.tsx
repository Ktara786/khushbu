import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import type { Portfolio, Project } from "@/types/portfolio";

export function ProjectCard({ project, labels }: { project: Project; labels: Pick<Portfolio["projects"], "liveLabel" | "sourceLabel" | "detailsLabel"> }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/90 bg-white/70 shadow-glass transition duration-300 hover:-translate-y-1.5 hover:shadow-float dark:border-white/10 dark:bg-white/5 dark:shadow-glass-dark dark:hover:shadow-float-dark">
      <div className="relative aspect-[4/3] overflow-hidden bg-accent/20">
        <Image src={project.image} alt={project.imageAlt} fill unoptimized={project.image.endsWith(".svg")}
          sizes="(min-width:1280px) 380px, (min-width:768px) 45vw, 92vw"
          className="object-contain transition duration-500 group-hover:scale-[1.04]" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-brand">{project.category}</p>
        <h3 className="mt-1 text-xl font-semibold">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => <li key={t} className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-[#5b47b0] dark:text-accent">{t}</li>)}
        </ul>
        <div className="relative z-10 mt-5 flex flex-wrap gap-2 pt-1">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !min-h-11 !px-4"><Globe size={16} aria-hidden="true" />{labels.liveLabel}</a>}
          {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !min-h-11 !px-4"><Github size={16} aria-hidden="true" />{labels.sourceLabel}</a>}
          <span className="ml-auto inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand">{labels.detailsLabel}<ArrowUpRight size={16} aria-hidden="true" /></span>
        </div>
      </div>
    </article>
  );
}
