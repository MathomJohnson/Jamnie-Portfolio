import { ireneBackstory } from "@/lib/projects/irene";
import { SlideShell } from "@/components/project/slide-shared";

export function BackstorySlide() {
  return (
    <SlideShell id="slide-backstory">
      <div className="page-gutter grid h-full grid-cols-1 content-center gap-y-8 py-16 lg:items-baseline md:py-24 lg:grid-cols-12">
        <h2 className="bodoni-title text-[clamp(2rem,3.2vw,3rem)] leading-[1.05] tracking-[-0.015em] text-[var(--irene-steel)] lg:col-span-4">
          {ireneBackstory.label}
        </h2>
        <div className="bodoni-title text-[clamp(2rem,6.4vw,3.25rem)] lg:text-[clamp(2.75rem,4.4vw,4.5rem)] leading-[1.12] tracking-[-0.02em] lg:col-span-8">
          <p className="text-balance text-[var(--irene-paper)]">{ireneBackstory.body}</p>
          <p className="mt-[0.7em] text-balance text-[var(--irene-accent)] italic">
            {ireneBackstory.pull}
          </p>
        </div>
      </div>
    </SlideShell>
  );
}
