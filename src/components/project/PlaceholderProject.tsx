import { ProjectHeader } from "@/components/project/ProjectHeader";
import type { Project } from "@/lib/projects";

/** Stand-in for a project listed in `projects` before its own page is built. */
export function PlaceholderProject({ project }: { project: Project }) {
  return (
    <>
      <ProjectHeader />
      <main id="main" className="page-gutter flex min-h-dvh flex-col justify-center pt-[var(--header-h)]">
        <h1 className="bodoni-poster text-[clamp(3rem,9vw,8rem)] leading-none tracking-[-0.03em]">
          {project.title}
        </h1>
        <p className="mt-6 text-soft">
          {project.discipline}, {project.year}
        </p>
        <p className="mt-10 max-w-md leading-relaxed">
          The walkthrough for this project is still being built.
        </p>
      </main>
    </>
  );
}
