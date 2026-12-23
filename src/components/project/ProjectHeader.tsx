import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "@/components/icons";
import { site } from "@/lib/content";

/** Shared by every project page: the way back on the left, whose site this is on the right. */
export function ProjectHeader({
  tone = "light",
  children,
}: {
  tone?: "light" | "dark";
  /** Sits centred between the two links on desktop. */
  children?: ReactNode;
}) {
  const dark = tone === "dark";

  return (
    <header
      className={`page-gutter fixed inset-x-0 top-0 z-30 ${
        dark
          ? "bg-[var(--irene-bg)] text-[var(--irene-paper)] md:bg-transparent"
          : "bg-paper text-ink"
      }`}
    >
      <div
        className={`relative flex h-[var(--header-h)] items-center justify-between gap-4 border-b ${
          dark ? "border-white/25" : "border-ink"
        }`}
      >
        <Link href="/#work" className="group flex h-11 items-center gap-3 text-sm">
          <ArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
          <span>
            <span className="max-sm:hidden">Selected </span>Works
          </span>
        </Link>
        {children}
        <Link href="/" className="flex h-11 items-center bodoni-text text-lg whitespace-nowrap">
          {site.name}
        </Link>
      </div>
    </header>
  );
}
