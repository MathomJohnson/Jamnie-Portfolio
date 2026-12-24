import { ActionLink } from "@/components/ActionLink";
import { ArrowUpRight } from "@/components/icons";
import { Section } from "@/components/Section";
import { SectionHeading, SectionRule } from "@/components/SectionHeading";
import { contact, site } from "@/lib/content";

export function Contact() {
  return (
    <Section id="contact" className="pb-6 sm:pb-6 lg:pb-6">
      <blockquote className="flex flex-1 items-center py-12 lg:py-8">
        <p className="max-w-[13em] bodoni-poster text-[clamp(3rem,8.6vw,9.5rem)] leading-[1.02] tracking-[-0.03em] text-balance italic">
          <span className="-ml-[0.4em] inline-block w-[0.4em] max-lg:ml-0">“</span>
          {contact.quote}”
        </p>
      </blockquote>

      <div className="relative">
        <SectionRule midPage />
        <SectionHeading section="contact" title={contact.title} />
        <div className="mt-6 flex flex-wrap items-center max-sm:flex-col max-sm:items-start gap-x-8 gap-y-2 lg:absolute lg:right-0 lg:bottom-0 lg:mt-0">
          <ActionLink href={`mailto:${site.email}`}>Email me</ActionLink>
          <ActionLink href={site.linkedinUrl} external variant="text" icon={<ArrowUpRight />}>
            LinkedIn
          </ActionLink>
          <ActionLink href={site.resumeUrl} external variant="text" icon={<ArrowUpRight />}>
            View résumé
          </ActionLink>
        </div>
      </div>

      <footer className="mt-10 flex flex-col text-sm text-soft sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <a href={`mailto:${site.email}`} className="link-underline flex h-11 items-center self-start text-ink">
          {site.email}
        </a>
      </footer>
    </Section>
  );
}
