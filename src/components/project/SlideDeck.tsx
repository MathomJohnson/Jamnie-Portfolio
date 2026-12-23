"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";

type SlideDeckProps = {
  children: ReactNode;
  onActiveChange: (index: number) => void;
};

const allSlides = () => Array.from(document.querySelectorAll<HTMLElement>("[data-slide]"));

/** Smooth or instant is left to CSS, which knows about reduced motion. */
export function scrollToSlide(index: number) {
  allSlides()[index]?.scrollIntoView({ block: "start" });
}

const forwardKeys = ["ArrowDown", "ArrowRight", "PageDown", " "];
const backKeys = ["ArrowUp", "ArrowLeft", "PageUp"];

export function SlideDeck({ children, onActiveChange }: SlideDeckProps) {
  const scrollerRef = useRef<HTMLElement>(null);

  // The current slide is the one crossing the middle of the screen. That holds both for the
  // desktop deck and for phones, where slides vary in height and the page itself scrolls.
  useEffect(() => {
    const slides = allSlides();
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) onActiveChange(slides.indexOf(current.target as HTMLElement));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [onActiveChange]);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const forward = forwardKeys.includes(event.key);
      const jump = event.key === "Home" || event.key === "End";
      if (!forward && !jump && !backKeys.includes(event.key)) return;
      // An enlarged drawing uses these keys to move around.
      if (document.querySelector("dialog[open]")) return;
      // Space presses the focused button; it must not also change slides.
      if (event.key === " " && event.target instanceof HTMLButtonElement) return;
      // Phones and narrow windows scroll the page normally.
      if (root.scrollHeight <= root.clientHeight) return;

      const slides = allSlides();
      const distance = (slide: HTMLElement) => Math.abs(slide.offsetTop - root.scrollTop);
      const current = slides.reduce(
        (best, slide, index) => (distance(slide) < distance(slides[best]) ? index : best),
        0,
      );

      event.preventDefault();
      if (jump) return scrollToSlide(event.key === "Home" ? 0 : slides.length - 1);
      scrollToSlide(Math.min(slides.length - 1, Math.max(0, current + (forward ? 1 : -1))));
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main
      id="main"
      ref={scrollerRef}
      className="irene-scroller overflow-x-hidden pt-[var(--header-h)] md:h-dvh md:overflow-y-auto md:pt-0"
    >
      {children}
    </main>
  );
}

export function useSlideState() {
  const [activeIndex, setActiveIndex] = useState(0);

  const onActiveChange = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  return { activeIndex, onActiveChange };
}
