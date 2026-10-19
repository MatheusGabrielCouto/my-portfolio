import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/app/data/portfolioData";
import { translations } from "@/app/data/translations";
import { ProjectDetail } from "@/app/components/projects/ProjectDetail";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  const copy = translations.pt.projects[project.key];
  return {
    title: `${project.name} | Matheus Gabriel`,
    description: copy.description,
    openGraph: {
      title: `${project.name} | Matheus Gabriel`,
      description: copy.description,
      images: [project.screens[0].src],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  if (!PROJECTS.some((p) => p.slug === slug)) notFound();
  return <ProjectDetail slug={slug} />;
}
