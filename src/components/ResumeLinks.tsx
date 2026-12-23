import { ActionLink } from "@/components/ActionLink";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { site } from "@/lib/content";

/** View opens the PDF itself in a new tab; Download saves the same file. */
export function ResumeLinks({ variant = "outline" }: { variant?: "outline" | "text" }) {
  return (
    <>
      <ActionLink href={site.resumeUrl} external variant={variant} icon={<ArrowUpRight />}>
        View résumé
      </ActionLink>
      <ActionLink
        href={site.resumeUrl}
        download="Jamnie-Whawhen-Resume.pdf"
        variant="text"
        icon={<ArrowDown />}
      >
        Download PDF
      </ActionLink>
    </>
  );
}
