import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { Portfolio, Project } from "@/types/portfolio";

export function ProjectCard({
  project,
  labels,
  reverse = false,
}: {
  project: Project;
  labels: Pick<Portfolio["projects"], "liveLabel" | "sourceLabel" | "detailsLabel">;
  reverse?: boolean;
}) {
  return (
    <article
      className={`group relative flex flex-col md:flex-row overflow-hidden rounded-[1.75rem] border border-white/90 bg-white/70 shadow-glass transition duration-300 hover:-translate-y-1.5 hover:shadow-float dark:border-white/10 dark:bg-white/5 dark:shadow-glass-dark dark:hover:shadow-float-dark ${reverse ? "md:flex-row-reverse" : ""}`}
    >
      <div className="relative flex-shrink-0 w-full md:w-1/2 aspect-[4/3] md:aspect-auto overflow-hidden bg-accent/20">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          unoptimized={project.image.endsWith(".svg")}
          sizes="(min-width:1280px) 380px, (min-width:768px) 45vw, 92vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition duration-300" />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand dark:text-accent">
            Featured Project
          </span>
        </div>
        <h3 className="mt-1 text-2xl font-semibold tracking-tight text-ink dark:text-ink md:text-3xl">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            {project.title}
          </Link>
        </h3>
        <div className="mt-4 bg-white/80 dark:bg-white/10 p-4 rounded-xl border border-white/90 dark:border-white/20">
          <p className="text-sm leading-relaxed text-muted dark:text-muted/80">{project.summary}</p>
        </div>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-brand dark:text-accent border border-accent/20 dark:border-accent/10">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white/80 dark:bg-white/10 px-3 py-2 text-xs font-medium text-ink dark:text-ink transition hover:bg-white/90 dark:hover:bg-white/20"
                aria-label={labels.liveLabel}
              >
                <GlobeIcon className="w-4 h-4" aria-hidden="true" />
                <span className="ml-1">{labels.liveLabel}</span>
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white/80 dark:bg-white/10 px-3 py-2 text-xs font-medium text-ink dark:text-ink transition hover:bg-white/90 dark:hover:bg-white/20"
                aria-label={labels.sourceLabel}
              >
                <GithubIcon className="w-4 h-4" aria-hidden="true" />
                <span className="ml-1">{labels.sourceLabel}</span>
              </a>
            )}
          </div>
          <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-brand dark:text-accent cursor-pointer">
            {labels.detailsLabel}<ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}

function GlobeIcon({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 019-9" />
    </svg>
  );
}

function GithubIcon({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-4.75 0-0.84-.23-1.66-.7-2.28 1.26-.36 1.94-1.05 2.04-1.92C21.23 9.12 19.52 7 18 7c-1.13 0-2.01.63-2.44 1.47a3.37 3.37 0 00-.94-2.61c-.46-.09-.93-.09-1.39-.09h-2.84c-.46 0-.93 0-1.39.09a3.37 3.37 0 00-.94 2.61c-.43-.84-1.31-1.47-2.44-1.47C10.02 7 7.69 9.12 5.76 11.27c.1.87.78 1.56 2.04 1.92-.47.62-.7 1.44-.7 2.28 0 3.21 3.3 4.4 6.44 4.75a3.37 3.37 0 00-.94 2.61 3.37 3.37 0 00-.94 2.61 3.37 3.37 0 00-.94 2.61m14-6v-3.87c0-.35-.02-.69-.07-1.02 0-.04-.01-.08-.01-.12 0-.14-.02-.28-.07-.41-.04-.12-.07-.24-.12-.35A1 1 0 0019.376 10c-.27-.09-.55-.14-.84-.18-.59-.08-1.2-.13-1.82-.15-.57-.02-1.14-.04-1.71-.06-.87-.03-1.74-.04-2.61-.04-.87 0-1.74.01-2.61.04-.57.02-1.14.04-1.71.06-.62.02-1.23.07-1.82.15-.29.04-.57.09-.84.18-.09.04-.17.09-.25.14-.04.13-.07.27-.07.41 0 .04-.01.08-.01.12 0 .33.01.67.07 1.02m-5.5 0c0 .55-.45 1-1 1s-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1zm-5 0c0 .55-.45 1-1 1s-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1zM8.75 15c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1z" />
    </svg>
  );
}
