"use client";

import { ProjectHeader } from "@/components/project/ProjectHeader";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ireneIndexHref, ireneSlides } from "@/lib/projects/irene";

export function ProjectChrome({ activeIndex }: { activeIndex: number }) {
  const router = useRouter();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      router.push(ireneIndexHref);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <ProjectHeader tone="dark">
      <p className="absolute left-1/2 hidden -translate-x-1/2 text-sm tabular-nums md:block">
        <span className="sr-only">Slide </span>
        {activeIndex + 1} / {ireneSlides.length}
      </p>
    </ProjectHeader>
  );
}
