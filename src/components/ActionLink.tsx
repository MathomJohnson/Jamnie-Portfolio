import type { ReactNode } from "react";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  /** Opens in a new tab. */
  external?: boolean;
  /** Saves the target instead of opening it, under this file name. */
  download?: string;
  /** `outline` is the one main action in a group; `text` is everything beside it. */
  variant?: "outline" | "text";
};

const variants = {
  outline:
    "h-12 border border-ink px-6 hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper",
  text: "link-underline h-12",
};

export function ActionLink({
  href,
  children,
  icon,
  external = false,
  download,
  variant = "outline",
}: ActionLinkProps) {
  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className={`inline-flex items-center gap-3 text-[0.9375rem] font-medium transition-colors duration-300 ${variants[variant]}`}
    >
      <span>{children}</span>
      {icon}
      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  );
}
