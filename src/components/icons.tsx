/** One 16px stroke set, so every arrow on the site shares a weight. */
function Icon({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`size-4 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
    >
      <path d={d} />
    </svg>
  );
}

type IconProps = { className?: string };

export const ArrowLeft = (props: IconProps) => <Icon d="M14.5 8h-13M6 3.5 1.5 8 6 12.5" {...props} />;
export const ArrowRight = (props: IconProps) => <Icon d="M1.5 8h13M10 3.5 14.5 8 10 12.5" {...props} />;
export const ArrowUpRight = (props: IconProps) => <Icon d="M3 13 13 3M5 3h8v8" {...props} />;
export const ArrowDown = (props: IconProps) => <Icon d="M8 1.5v9M4 7l4 4 4-4M2.5 14.5h11" {...props} />;
