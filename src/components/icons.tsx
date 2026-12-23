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
export const ArrowUp = (props: IconProps) => <Icon d="M8 14.5v-13M3.5 6 8 1.5 12.5 6" {...props} />;
export const ArrowDown = (props: IconProps) => <Icon d="M8 1.5v13M3.5 10 8 14.5 12.5 10" {...props} />;
export const Download = (props: IconProps) => <Icon d="M8 1.5v9M4 7l4 4 4-4M2.5 14.5h11" {...props} />;
export const Expand = (props: IconProps) => <Icon d="M9.5 2H14v4.5M14 2 9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" {...props} />;
export const Close = (props: IconProps) => <Icon d="M3 3l10 10M13 3 3 13" {...props} />;
export const Rotate = (props: IconProps) => <Icon d="M13.8 9.5A6 6 0 1 1 13.5 5M14 1.5V5h-3.5" {...props} />;
