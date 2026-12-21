"use client";

import { Icon } from "@/components/Icon";
import { portfolio as d } from "@/data";

type Variant = "mobile" | "desktop";

export function SocialLinks({ variant }: { variant: Variant }) {
  const social = d.social;

  const linkClasses = {
    mobile:
      "grid place-items-center h-11 w-11 rounded-full bg-transparent text-slate-600 hover:text-[#0f766e] dark:text-slate-400 dark:hover:text-[#64E6D6] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-offset-[#0b141f]",
    desktop:
      "grid place-items-center h-12 w-12 rounded-full bg-transparent text-slate-600 hover:text-[#0f766e] dark:text-slate-400 dark:hover:text-[#64E6D6] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-offset-[#0b141f]",
  };

  if (variant === "mobile") {
    return (
      <div className="lg:hidden mt-10 flex items-center justify-center gap-6">
        {social.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className={linkClasses.mobile}
          >
            <Icon name={s.icon} size={20} aria-hidden="true" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <>
      {/* Extra empty space before the social links pushes them to the bottom */}
      <div className="flex-1" />

      {/* Social icons */}
      <div className="flex flex-col items-center space-y-8">
        {social.map((s) => (
          <div key={s.label} className="relative">
            <div className="" />
            <a
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={linkClasses.desktop}
            >
              <Icon name={s.icon} size={24} aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>

      {/* Line below last icon */}
      <div className="w-[1px] h-20 bg-[#0f766e]/20 dark:bg-[#64E6D6]/20 mx-auto mb-4" />
    </>
  );
}
