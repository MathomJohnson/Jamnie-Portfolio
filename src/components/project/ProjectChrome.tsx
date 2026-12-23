"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ArrowDown, ArrowUp } from "@/components/icons";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { scrollToSlide } from "@/components/project/SlideDeck";
import { ireneIndexHref, ireneSlides } from "@/lib/projects/irene";

const stepButton =
  "hidden size-11 cursor-pointer place-items-center transition-opacity disabled:cursor-default disabled:opacity-35 md:grid";

export function ProjectChrome({ activeIndex }: { activeIndex: number }) {
  const router = useRouter();
  const count = ireneSlides.length;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Escape closes an enlarged drawing first.
      if (document.querySelector("dialog[open]")) return;
      event.preventDefault();
      router.push(ireneIndexHref);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <ProjectHeader tone="dark">
      <div className="flex items-center text-sm tabular-nums md:absolute md:left-1/2 md:-translate-x-1/2">
        <button
          type="button"
          aria-label="Previous slide"
          disabled={activeIndex === 0}
          onClick={() => scrollToSlide(activeIndex - 1)}
          className={stepButton}
        >
          <ArrowUp />
        </button>
        <p className="min-w-11 text-center">
          <span className="sr-only">Slide </span>
          {activeIndex + 1} / {count}
        </p>
        <button
          type="button"
          aria-label="Next slide"
          disabled={activeIndex === count - 1}
          onClick={() => scrollToSlide(activeIndex + 1)}
          className={stepButton}
        >
          <ArrowDown />
        </button>
      </div>
      {/* The header's own hairline fills in as the project is read. */}
      <div
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-[var(--irene-paper)] transition-transform duration-700 ease-[var(--ease-out-expo)]"
        style={{ transform: `scaleX(${(activeIndex + 1) / count})` }}
      />
    </ProjectHeader>
  );
}
