"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { SlideCaption, SlideShell } from "@/components/project/slide-shared";
import { ZoomableDrawing } from "@/components/project/ZoomableDrawing";
import type { IrenePanel, IreneSlide } from "@/lib/projects/irene";

const GAP = 32;

function groupByRow(panels: readonly IrenePanel[]) {
  const rows = new Map<number, IrenePanel[]>();
  for (const panel of panels) {
    const row = panel.row ?? 1;
    rows.set(row, [...(rows.get(row) ?? []), panel]);
  }
  return [...rows.values()];
}

/** The largest single scale at which every drawing fits, so sizes can be compared by eye. */
function useSharedScale(panels: readonly IrenePanel[]) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const media = window.matchMedia("(min-width: 768px)");
    const rows = groupByRow(panels);

    const measure = () => {
      const style = getComputedStyle(frame);
      const innerW =
        frame.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const slide = frame.parentElement as HTMLElement;
      const caption = slide.querySelector<HTMLElement>("[data-caption]");
      const stacked = caption && getComputedStyle(caption).position !== "absolute";
      const innerH =
        slide.clientHeight -
        parseFloat(getComputedStyle(slide).paddingTop) -
        (stacked ? caption.offsetHeight : 0) -
        parseFloat(style.paddingTop) -
        parseFloat(style.paddingBottom);
      const labelH = frame.querySelector("figcaption")?.getBoundingClientRect().height ?? 48;

      // Stacked (phones) the slide grows with its content, so only width limits the scale.
      const next = media.matches
        ? Math.min(
            ...rows.map(
              (row) =>
                (innerW - GAP * (row.length - 1)) / row.reduce((sum, panel) => sum + panel.width, 0),
            ),
            (innerH - labelH * rows.length - GAP * (rows.length - 1)) /
              rows.reduce((sum, row) => sum + Math.max(...row.map((panel) => panel.height)), 0),
          )
        : innerW / Math.max(...panels.map((panel) => panel.width));

      setScale(Number.isFinite(next) && next > 0 ? next : 0);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    media.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
    };
  }, [panels]);

  return { frameRef, scale };
}

/** Several drawings at one scale, standing on a shared line with their titles beneath. */
export function PanelSlide({ slide }: { slide: IreneSlide }) {
  const panels = slide.panels ?? [];
  const { frameRef, scale } = useSharedScale(panels);
  const columns = Math.max(1, ...groupByRow(panels).map((row) => row.length));

  return (
    <SlideShell id={`slide-${slide.id}`}>
      <div className="relative flex w-full flex-col justify-center md:h-full md:pt-[var(--header-h)]">
        <div
          ref={frameRef}
          className="page-gutter flex justify-center md:pb-8 lg:flex-1 lg:items-end lg:pt-8 lg:pb-10 lg:pl-[36%]"
        >
          <div
            className="flex flex-col gap-8 md:grid md:items-end"
            style={{ gridTemplateColumns: `repeat(${columns}, max-content)` }}
          >
            {panels.map((panel) => {
              const width = Math.floor(panel.width * scale);
              const height = Math.floor(panel.height * scale);
              const alone = panels.filter((other) => other.row === panel.row).length === 1;
              return (
                <figure
                  key={panel.sheet}
                  style={{ gridRow: panel.row ?? 1, gridColumn: alone ? "1 / -1" : undefined }}
                >
                  <ZoomableDrawing
                    src={panel.src}
                    alt={panel.alt}
                    width={panel.width}
                    height={panel.height}
                    label={panel.label}
                    style={{ width, height }}
                  >
                    <Image
                      src={panel.src}
                      alt={panel.alt}
                      width={panel.width}
                      height={panel.height}
                      sizes="(min-width: 768px) 40vw, 90vw"
                      className="irene-line-art h-full w-full max-w-none"
                    />
                  </ZoomableDrawing>
                  <figcaption className="flex items-baseline gap-3 pt-3">
                    <span className="bodoni-text text-xl leading-none">{panel.label}</span>
                    <span className="text-[0.8125rem] text-[var(--irene-steel)]">{panel.sheet}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
        <SlideCaption heading={slide.heading} caption={slide.caption} placement="beside" />
      </div>
    </SlideShell>
  );
}
