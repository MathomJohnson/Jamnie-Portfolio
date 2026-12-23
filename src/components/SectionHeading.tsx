type SectionHeadingProps = {
  /** Id of the enclosing Section, which this heading names. */
  section: string;
  title: string;
  size?: "large" | "small";
  /** At the top of a screen the header's own line does this job on desktop, so it is hidden. */
  midPage?: boolean;
  className?: string;
};

const sizes = {
  large: "text-[clamp(2.5rem,5vw,4.75rem)] tracking-[-0.02em]",
  small: "text-[clamp(2rem,3.2vw,3rem)] tracking-[-0.015em]",
};

/** A hairline that draws itself as the section arrives, then the title set in Bodoni. */
export function SectionHeading({
  section,
  title,
  size = "large",
  midPage = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <div
        aria-hidden
        className={`mb-5 h-px w-full bg-rule lg:mb-7 ${midPage ? "" : "draw-rule lg:hidden"}`}
      />
      <h2
        id={`${section}-title`}
        className={`bodoni-title leading-[1.05] text-balance ${sizes[size]}`}
      >
        {title}
      </h2>
    </div>
  );
}
