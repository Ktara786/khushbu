import raw from "./portfolio.json";
import type { Portfolio } from "@/types/portfolio";

/** Single access point for all portfolio content (edit src/data/portfolio.json). */
export const portfolio: Portfolio = raw as Portfolio;
export const getProject = (slug: string) => portfolio.projects.items.find((p) => p.slug === slug);
