import { closeW } from "@/components/closeW";

type SectionHeadingProps = {
  /** Id of the enclosing Section, which this heading names. */
  section: string;
  title: string;
  size?: "large" | "small";
};

const sizes = {
  large: "text-[clamp(2.5rem,5vw,4.75rem)] tracking-[-0.02em]",
  small: "text-[clamp(2rem,3.2vw,3rem)] tracking-[-0.015em]",
};

export function SectionHeading({ section, title, size = "large" }: SectionHeadingProps) {
  return (
    <h2
      id={`${section}-title`}
      className={`bodoni-title leading-[1.05] text-balance ${sizes[size]}`}
    >
      {closeW(title)}
    </h2>
  );
}

/** A hairline above a section that draws itself as the section arrives. At the top of a
    screen the header's own line does this job on desktop, so only a `midPage` one shows there. */
export function SectionRule({ midPage = false }: { midPage?: boolean }) {
  return (
    <div
      aria-hidden
      className={`mb-5 h-px w-full shrink-0 bg-rule lg:mb-7 ${midPage ? "" : "draw-rule lg:hidden"}`}
    />
  );
}
