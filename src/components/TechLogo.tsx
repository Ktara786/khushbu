"use client";
import { useState } from "react";
import { Icon } from "./Icon";
import type { TechItem } from "@/types/portfolio";

/** Brand logo from Simple Icons (by slug in JSON); falls back to a Lucide icon. */
export function TechLogo({ item }: { item: TechItem }) {
  const [failed, setFailed] = useState(false);
  if (item.logo && !failed) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`https://cdn.simpleicons.org/${item.logo}`} alt="" width={30} height={30} loading="lazy" onError={() => setFailed(true)} className="h-[30px] w-[30px]" />;
  }
  return <Icon name={item.icon} size={28} className="text-brand" />;
}
