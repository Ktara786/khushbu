import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Float, Reveal } from "./Motion";
import { Icon } from "./Icon";
import { ResumeModal } from "./ResumeModal";
import type { Portfolio } from "@/types/portfolio";

export function Hero({ person, hero }: { person: Portfolio["person"]; hero: Portfolio["hero"] }) {
  const img = hero.profileImage?.src ? hero.profileImage : null;
  return (
    <section id={hero.id} aria-labelledby="hero-title" className="panel relative mt-4 overflow-hidden !p-6 sm:!p-12">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div className="order-2 lg:order-1">
          <Reveal><p className="eyebrow">{hero.greeting}</p></Reveal>
          <Reveal delay={0.08}><h1 id="hero-title" className="mt-3 text-5xl font-semibold tracking-tight sm:text-7xl">{person.name}</h1></Reveal>
          <Reveal delay={0.16}>
            <p className="mt-3 bg-gradient-to-r from-brand to-accent bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl">{person.title}</p>
          </Reveal>
          <Reveal delay={0.24}><p className="mt-5 max-w-md text-base leading-relaxed text-muted">{hero.description}</p></Reveal>
          <Reveal delay={0.32} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={hero.primaryCta.href} className="btn-primary">{hero.primaryCta.label} <ArrowUpRight size={16} aria-hidden="true" /></a>
            {hero.resume.url && (
              <ResumeModal url={hero.resume.url} label={hero.resume.label} className="btn-secondary" />
            )}
          </Reveal>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-none">
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-accent/40 blur-3xl" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-white/80 bg-gradient-to-br from-white/90 via-[#E9E4FB] to-accent/60 shadow-float dark:border-white/10 dark:from-white/10 dark:via-white/5 dark:shadow-float-dark">
            {img ? (
              <Image src={img.src} alt={img.alt} fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
            ) : (
              <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
                <div className="absolute h-56 w-56 rounded-full bg-gradient-to-br from-white to-brand/50 blur-sm" />
                <span className="relative text-7xl font-bold tracking-tight text-brand/90">{person.monogram}</span>
              </div>
            )}
          </div>
          {hero.floatingCards.map((c, i) => (
            <Float key={c.title} delay={i * 1.2} amount={7}
              className={`glass absolute flex items-center gap-3 rounded-2xl p-3 pr-4 ${i === 0 ? "-left-2 top-8 sm:-left-8" : "-right-2 bottom-10 sm:-right-8"}`}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand dark:bg-white/10 dark:text-accent"><Icon name={c.icon} size={20} /></span>
              <span className="text-xs leading-tight"><b className="block text-sm">{c.title}</b><span className="text-muted">{c.text}</span></span>
            </Float>
          ))}
        </div>
      </div>
    </section>
  );
}
