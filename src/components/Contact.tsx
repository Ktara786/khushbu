import { Download, Mail } from "lucide-react";
import { Reveal } from "./Motion";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import type { Portfolio } from "@/types/portfolio";

export function Contact({ data, social }: { data: Portfolio["contact"]; social: Portfolio["social"] }) {
  const emailHref = social.find((s) => s.label === "Email")?.href ?? "mailto:";

  return (
    <section id={data.id} className="panel">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <Reveal>
          <SectionHeader data={data} />
          <ul className="mt-8 space-y-3">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target={s.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer"
                  className="flex min-h-12 items-center gap-3 rounded-2xl text-sm transition hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-glass dark:bg-white/10 dark:text-accent dark:shadow-none"><Icon name={s.icon} size={18} /></span>
                  <span><span className="block text-xs text-muted">{s.label}</span><span className="break-all font-medium">{s.value}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="tile flex h-full flex-col justify-center gap-5 p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{data.emailCta.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{data.emailCta.text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={emailHref} className="btn-primary w-full sm:w-auto">
                {data.emailCta.label} <Mail size={16} aria-hidden="true" />
              </a>
              <a href={data.resume.url} download className="btn-secondary w-full sm:w-auto">
                {data.resume.label} <Download size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
