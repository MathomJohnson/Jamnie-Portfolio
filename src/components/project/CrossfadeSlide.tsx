"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { IreneSlide } from "@/lib/projects/irene";
import { SlideCaption, SlideShell } from "@/components/project/slide-shared";

const DWELL_MS = 4000;

export function CrossfadeSlide({ slide }: { slide: IreneSlide }) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  // Choosing a view by hand ends the automatic fade.
  const [held, setHeld] = useState(false);
  const sources = slide.sources ?? [];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.4 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || held || !inView || sources.length < 2) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % sources.length);
    }, DWELL_MS);
    return () => window.clearInterval(id);
  }, [held, inView, reduce, sources.length]);

  return (
    <SlideShell id={`slide-${slide.id}`}>
      <div ref={rootRef} className="relative w-full md:h-full">
        <div
          className="header-scrim relative w-full max-md:aspect-[var(--ar)] md:absolute md:inset-0"
          style={{ "--ar": `${slide.width} / ${slide.height}` } as React.CSSProperties}
        >
          {sources.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt={index === active ? (slide.alt ?? "") : ""}
              fill
              sizes="100vw"
              className={`object-cover transition-opacity duration-[1500ms] ease-in-out ${
                index === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
        <SlideCaption heading={slide.heading} caption={slide.caption} />
        <div
          role="group"
          aria-label="Balcony views"
          className="page-gutter absolute right-0 z-20 flex items-center text-sm max-md:top-[calc(100vw/var(--ar))] md:bottom-7"
          style={{ "--ar": (slide.width ?? 1) / (slide.height ?? 1) } as React.CSSProperties}
        >
          <span aria-hidden className="mr-2 text-[var(--irene-paper)]/85">
            View
          </span>
          {sources.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-pressed={index === active}
              onClick={() => {
                setHeld(true);
                setActive(index);
              }}
              className={`flex h-11 min-w-11 cursor-pointer items-center justify-center text-sm tabular-nums transition-colors ${
                index === active
                  ? "text-[var(--irene-paper)] underline underline-offset-8"
                  : "text-[var(--irene-steel)] hover:text-[var(--irene-paper)]"
              }`}
            >
              <span className="sr-only">Show view </span>
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
