import type { ReactNode } from "react";

/** Bodoni's W leaves a hole before the next letter at display sizes; this closes it.
    `--w-close` adjusts the amount where the next letter is tall enough to touch. */
export function closeW(text: string): ReactNode {
  return text.split(/(W)/).map((part, index) =>
    part === "W" ? (
      <span key={index} className="tracking-[var(--w-close,-0.07em)]">
        W
      </span>
    ) : (
      part
    ),
  );
}
