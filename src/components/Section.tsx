import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  /** Names the section when it has no visible heading of its own. */
  label?: string;
};

/** One full screen on desktop, starting below the fixed header. Grows if its content is taller. */
export function Section({ id, children, className = "", label }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      aria-labelledby={label ? undefined : `${id}-title`}
      className={`snap-section page-gutter flex w-full flex-col pt-[calc(var(--header-h)+1.5rem)] pb-14 sm:pb-20 lg:min-h-dvh lg:pt-[calc(var(--header-h)+2.5rem)] lg:pb-10 ${className}`}
    >
      {children}
    </section>
  );
}
