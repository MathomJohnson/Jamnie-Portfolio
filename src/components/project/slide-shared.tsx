import type { ReactNode } from "react";

type SlideCaptionProps = {
  heading: string;
  caption: string;
  /** The first slide carries the page title. */
  as?: "h1" | "h2";
  /** Over a photo the caption gets a scrim; beside a drawing it sits in its own column. */
  placement?: "over" | "beside" | "below";
  /** Follows the caption text. */
  children?: ReactNode;
};

const placements = {
  over: "md:absolute md:inset-x-0 md:bottom-0 md:bg-gradient-to-t md:from-black md:via-black/80 md:to-transparent md:pt-40 md:pb-10",
  beside: "lg:absolute lg:bottom-0 lg:left-0 lg:w-[34%] lg:pt-0 lg:pr-0 lg:pb-10",
  below: "lg:absolute lg:inset-x-0 lg:bottom-0 lg:pt-0 lg:pb-10",
};

export function SlideCaption({
  heading,
  caption,
  as: Heading = "h2",
  placement = "over",
  children,
}: SlideCaptionProps) {
  return (
    <div
      data-caption
      className={`page-gutter pointer-events-none relative z-10 shrink-0 ${
        // Stacked, a title comes before the picture it names. Only the cover leads with its picture.
        Heading === "h1" ? "pt-5 pb-10" : "order-first pt-10 pb-6"
      } ${placements[placement]}`}
    >
      <Heading
        className={`leading-[1.02] text-[var(--irene-paper)] ${
          Heading === "h1"
            ? "bodoni-poster -ml-[0.02em] text-[clamp(4rem,9vw,10rem)] tracking-[-0.03em]"
            : "bodoni-title text-[clamp(2rem,3.2vw,3rem)] tracking-[-0.015em]"
        }`}
      >
        {heading}
      </Heading>
      <p className="mt-3 max-w-[36rem] text-[0.9375rem] leading-relaxed text-pretty text-[var(--irene-paper)]/85">
        {caption}
      </p>
      {children}
    </div>
  );
}

export function SlideShell({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-slide
      className={`irene-slide relative w-full shrink-0 max-md:pb-8 max-md:scroll-mt-[var(--header-h)] md:h-dvh ${className}`}
    >
      {children}
    </section>
  );
}
