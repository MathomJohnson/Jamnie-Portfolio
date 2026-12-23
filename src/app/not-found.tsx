import type { Metadata } from "next";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { ActionLink } from "@/components/ActionLink";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <ProjectHeader />
      <main id="main" className="page-gutter flex min-h-dvh flex-col justify-center pt-[var(--header-h)]">
        <h1 className="bodoni-poster text-[clamp(2.75rem,7vw,6rem)] leading-none tracking-[-0.02em]">
          Page not found
        </h1>
        <p className="mt-6 max-w-md leading-relaxed text-soft">
          This page doesn’t exist, or it has moved.
        </p>
        <div className="mt-10">
          <ActionLink href="/">Go to the home page</ActionLink>
        </div>
      </main>
    </>
  );
}
