"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Works" },
  { id: "contact", label: "Contact" },
];

/** Masthead and section links. The link for the section on screen stays underlined. */
export function SiteHeader() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = ["hero", ...links.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null);

    // The current section is the last one to have passed the middle of the screen. At the
    // very bottom it is always the last section, which on tall screens may never get there.
    const update = () => {
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter(
        (section) => section.getBoundingClientRect().top <= window.innerHeight / 2,
      );
      const current = atEnd ? sections.at(-1) : passed.at(-1);
      if (current) setActive(current.id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="page-gutter fixed inset-x-0 top-0 z-30 bg-paper">
      <div className="flex h-[var(--header-h)] items-center justify-between gap-4 border-b border-ink">
        <a href="#hero" className="label flex h-11 items-center whitespace-nowrap max-[22rem]:hidden">
          {site.masthead}
        </a>
        <nav aria-label="Main" className="flex gap-5 sm:gap-9">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "true" : undefined}
              className="link-underline flex h-11 items-center text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
