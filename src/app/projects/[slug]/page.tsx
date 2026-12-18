import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProjectDetails from "@/components/ProjectDetails";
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

  return (
    <>
      <ProjectDetails
        project={p}
        labels={d.projects.labels}
        backLabel={d.projects.backLabel}
        person={d.person}
        navigation={d.navigation}
      />
    </>
  );
}
