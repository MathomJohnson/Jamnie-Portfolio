import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { about } from "@/lib/content";

export function About() {
  const [lede, ...rest] = about.paragraphs;

  return (
    <Section id="about">
      <SectionHeading section="about" title={about.title} />
      <div className="mt-8 grid flex-1 grid-cols-1 lg:mt-0 lg:grid-cols-12 lg:content-end">
        <div className="max-w-[44rem] lg:col-span-7 lg:col-start-6">
          <p className="text-[clamp(1.25rem,1.8vw,1.625rem)] leading-[1.45] tracking-[-0.01em] text-pretty">
            {lede}
          </p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-[1.0625rem] leading-[1.7] text-pretty">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
