import Image from "next/image";
import type { IreneSlide } from "@/lib/projects/irene";
import { SlideCaption, SlideShell } from "@/components/project/slide-shared";

export function Slide({ slide }: { slide: IreneSlide }) {
  const first = slide.id === "front";

  return (
    <SlideShell id={`slide-${slide.id}`}>
      <div className="relative w-full md:h-full">
        {slide.src ? (
          // Phones: the image at its own aspect ratio. Desktop: renders fill the slide,
          // drawings keep clear of the caption beside them.
          <div
            className={`relative w-full max-md:aspect-[var(--ar)] md:absolute md:inset-0 ${
              slide.contain
                ? "md:top-[var(--header-h)] md:bottom-44 md:w-auto lg:right-[var(--gutter)] lg:bottom-0 lg:left-[36%]"
                : "header-scrim"
            }`}
            style={{ "--ar": `${slide.width} / ${slide.height}` } as React.CSSProperties}
          >
            <Image
              src={slide.src}
              alt={slide.alt ?? ""}
              fill
              preload={first}
              sizes={slide.contain ? "(min-width: 1024px) 66vw, 100vw" : "100vw"}
              className={
                slide.contain ? "irene-line-art object-contain p-4 sm:p-10 lg:px-0" : "object-cover"
              }
            />
          </div>
        ) : null}
        <SlideCaption
          as={first ? "h1" : "h2"}
          heading={slide.heading}
          caption={slide.caption}
          placement={slide.contain ? "beside" : "over"}
        />
      </div>
    </SlideShell>
  );
}
