import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { getProject, portfolio as d } from "@/data";
import ProjectDetails from "@/components/ProjectDetails";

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
      <ProjectDetails project={p} labels={L} backLabel={d.projects.backLabel} />
      <Footer text={d.footer.text} />
    </>
  );
}
