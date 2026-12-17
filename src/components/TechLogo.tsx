"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import type { TechItem } from "@/types/portfolio";

/** Brand marks whose official color is too dark to read on a dark surface. */
const DARK_BRAND_LOGOS = new Set(["nextdotjs", "medusa", "vercel", "prisma", "express", "github", "openai"]);

/** Brand logo from Simple Icons (by slug in JSON); falls back to a Lucide icon. */
export function TechLogo({
  item,
  size = 30,
  className = "",
}: {
  item: TechItem;
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (item.logo && !failed) {
    const invertOnDark = DARK_BRAND_LOGOS.has(item.logo);
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={`https://cdn.simpleicons.org/${item.logo}`}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{ width: size, height: size }}
        className={`shrink-0 object-contain ${invertOnDark ? "dark:invert" : ""} ${className}`}
      />
    );
  }

  return <Icon name={item.icon} size={size} className={`shrink-0 ${className || "text-brand"}`} />;
}
