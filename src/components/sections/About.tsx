import { Section } from "@/components/Section";
import { SectionHeading, SectionRule } from "@/components/SectionHeading";
import { about } from "@/lib/content";

export function About() {
  const [lede, ...rest] = about.paragraphs;

  return (
    <Section id="about">
      <SectionRule />
      <div className="grid flex-1 grid-cols-1 content-center gap-8 lg:grid-cols-12 lg:items-baseline lg:gap-x-10">
        <div className="lg:col-span-4">
          <SectionHeading section="about" title={about.title} />
        </div>
        <div className="max-w-[48rem] lg:col-span-8">
          <p className="text-[clamp(1.25rem,2.1vw,2rem)] leading-[1.4] tracking-[-0.01em] text-pretty">
            {lede}
          </p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="mt-6 max-w-[42rem] text-[1.0625rem] leading-[1.7] text-pretty">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
