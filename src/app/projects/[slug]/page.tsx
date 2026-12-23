import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { FeedingSanFranciscoProject } from "@/components/project/feeding-san-francisco/FeedingSanFranciscoProject";
import { IreneProject } from "@/components/project/irene/IreneProject";
import { getProject, projects } from "@/lib/projects";
import { PlaceholderProject } from "@/components/project/PlaceholderProject";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);

  if (!project) return {};

  if (slug === "irene") {
    return {
      title: project.title,
      description:
        "Six floors of red steel and glass. Irene began in Rhino during a third full redesign before being rebuilt in Revit.",
    };
  }

  if (slug === "feeding-san-francisco") {
    return {
      title: project.title,
      description:
        "Designing systems of care: 90 curated resource boxes, designed and packed by students and distributed at Mother Brown's Kitchen in San Francisco.",
    };
  }

  return {
    title: project.title,
  };
}

/** Browser chrome on phones takes the project's own background. */
export async function generateViewport(props: PageProps<"/projects/[slug]">): Promise<Viewport> {
  const { slug } = await props.params;
  return { themeColor: getProject(slug)?.palette.paper };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);

  if (!project) notFound();

  if (slug === "irene") {
    return <IreneProject />;
  }

  if (slug === "feeding-san-francisco") {
    return <FeedingSanFranciscoProject project={project} />;
  }

  return <PlaceholderProject project={project} />;
}
