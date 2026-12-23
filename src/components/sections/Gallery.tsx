import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { SectionHeading, SectionRule } from "@/components/SectionHeading";
import { work } from "@/lib/content";
import { projects, type Project } from "@/lib/projects";

export function Gallery() {
  return (
    <Section id="work">
      <SectionRule />
      <SectionHeading section="work" title={work.title} />
      <p className="label mt-4">{work.disciplines.join(" · ")}</p>

      <ul className="mt-8 grid flex-1 grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-6 lg:mt-10 lg:gap-10">
        {projects.map((project, index) => (
          <li key={project.slug} className="flex">
            <ProjectTile project={project} number={String(index + 1).padStart(2, "0")} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ProjectTile({ project, number }: { project: Project; number: string }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group flex w-full flex-col">
      {/* 4:3 tiles on phones and tablets; on desktop they fill what is left of the screen. */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden border border-rule transition-colors duration-300 group-hover:border-ink group-focus-visible:border-ink lg:aspect-auto lg:min-h-72 lg:flex-1"
        style={{ backgroundColor: project.palette.paper }}
      >
        <Image
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          fill
          sizes="(min-width: 640px) 46vw, 90vw"
          className="object-contain transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
        />
      </div>
      <div className="flex items-baseline justify-between gap-6 pt-4">
        <h3 className="flex items-baseline gap-3">
          <span className="text-sm whitespace-nowrap text-soft">{number} —</span>{" "}
          <span className="link-underline [--underline-y:100%] bodoni-text pb-1 text-[1.3125rem] leading-tight sm:text-2xl">{project.title}</span>
        </h3>
        <p className="text-sm text-soft">{project.year}</p>
      </div>
    </Link>
  );
}
