import Image from "next/image";
import { ArrowDown } from "@/components/icons";
import { scrollToSlide } from "@/components/project/SlideDeck";
import { SlideCaption, SlideShell } from "@/components/project/slide-shared";
import { ZoomableDrawing } from "@/components/project/ZoomableDrawing";
import type { IreneSlide } from "@/lib/projects/irene";

/** Below this the file is no larger than it already appears, so enlarging would only blur it. */
const MIN_ZOOM_WIDTH = 1200;

/** One image with its caption: stacked on phones and tablets, side by side on desktop. */
export function Slide({ slide }: { slide: IreneSlide }) {
  const first = slide.id === "front";
  const { src, width = 1, height = 1 } = slide;
  const drawing = slide.contain;

  const image = src ? (
    <Image
      src={src}
      alt={slide.alt ?? ""}
      fill
      preload={first}
      sizes="(min-width: 1024px) 62vw, 100vw"
      className={
        drawing ? "irene-line-art object-contain" : "object-contain md:object-top lg:object-right-bottom"
      }
    />
  ) : null;

  return (
    <SlideShell id={`slide-${slide.id}`}>
      <div className="relative w-full md:h-full">
        <div
          className={`relative md:absolute md:inset-x-[var(--gutter)] md:top-[calc(var(--header-h)+2rem)] lg:bottom-10 lg:left-[36%] ${
            drawing ? "max-md:p-4 md:bottom-52" : "md:bottom-80"
          }`}
        >
          {/* Never shown larger than the file itself, so it stays sharp. */}
          <div
            className={`relative mx-auto w-full max-md:aspect-[var(--ar)] md:h-full ${drawing ? "" : "lg:mr-0"}`}
            style={{ "--ar": `${width} / ${height}`, maxWidth: width } as React.CSSProperties}
          >
            {src && drawing && width >= MIN_ZOOM_WIDTH ? (
              <ZoomableDrawing
                src={src}
                alt={slide.alt ?? ""}
                width={width}
                height={height}
                label={slide.heading}
                className="h-full w-full"
              >
                {image}
              </ZoomableDrawing>
            ) : (
              image
            )}
          </div>
        </div>
        <SlideCaption
          as={first ? "h1" : "h2"}
          heading={slide.heading}
          caption={slide.caption}
          placement="beside"
        >
          {first ? (
            <button
              type="button"
              onClick={() => scrollToSlide(1)}
              className="group pointer-events-auto mt-6 hidden h-11 cursor-pointer items-center gap-3 text-[0.9375rem] font-medium md:flex"
            >
              Next slide
              <ArrowDown className="transition-transform duration-300 group-hover:translate-y-1" />
            </button>
          ) : null}
        </SlideCaption>
      </div>
    </SlideShell>
  );
}
