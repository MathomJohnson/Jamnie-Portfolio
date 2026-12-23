"use client";

import Image from "next/image";
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { Close, Expand } from "@/components/icons";

type ZoomableDrawingProps = {
  src: string;
  alt: string;
  /** Pixel size of the file, which it never opens larger than. */
  width: number;
  height: number;
  label: string;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
};

/** One file pixel per screen pixel where that is already a clear step up from fitting the
    window; otherwise larger, up to the file's own size. */
function enlargedWidth(width: number, height: number) {
  const sharp = width / Math.min(window.devicePixelRatio || 1, 2);
  const fitted = Math.min(window.innerWidth, (window.innerHeight * width) / height);
  return Math.round(Math.min(width, Math.max(sharp, fitted * 1.6)));
}

/** A drawing that opens full screen, to be dragged or scrolled around. */
export function ZoomableDrawing({
  src,
  alt,
  width,
  height,
  label,
  className = "",
  style,
  children,
}: ZoomableDrawingProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  // Width of the enlarged drawing while it is open.
  const [zoom, setZoom] = useState<number | null>(null);
  const open = zoom !== null;

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!open || !sheet) return;
    dialogRef.current?.showModal();
    sheet.scrollTo({
      left: (sheet.scrollWidth - sheet.clientWidth) / 2,
      top: (sheet.scrollHeight - sheet.clientHeight) / 2,
      behavior: "instant",
    });
    sheet.focus();
  }, [open]);

  // Touch already pans by scrolling; this gives a mouse the same.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const sheet = event.currentTarget;
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      left: sheet.scrollLeft,
      top: sheet.scrollTop,
    };
    sheet.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    event.currentTarget.scrollLeft = drag.left - (event.clientX - drag.x);
    event.currentTarget.scrollTop = drag.top - (event.clientY - drag.y);
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setZoom(enlargedWidth(width, height))}
        className={`group relative block cursor-zoom-in ${className}`}
        style={style}
      >
        {children}
        <span className="absolute right-0 bottom-0 grid size-9 place-items-center bg-[var(--irene-bg)] text-[var(--irene-steel)] transition-colors group-hover:text-[var(--irene-paper)] group-focus-visible:text-[var(--irene-paper)]">
          <Expand />
        </span>
        <span className="sr-only">Enlarge {label}</span>
      </button>

      {open ? (
        <dialog
          ref={dialogRef}
          aria-label={label}
          onClose={() => setZoom(null)}
          className="m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-[var(--irene-bg)] text-[var(--irene-paper)] open:flex"
        >
          <div className="page-gutter shrink-0">
            <div className="flex h-[var(--header-h)] items-center justify-between border-b border-white/25">
              <p className="bodoni-text text-lg">{label}</p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="flex h-11 cursor-pointer items-center gap-3 text-sm"
              >
                Close
                <Close />
              </button>
            </div>
          </div>
          <div
            ref={sheetRef}
            role="group"
            tabIndex={0}
            aria-label={`${label}, enlarged. Scroll to move around.`}
            className="flex min-h-0 flex-1 cursor-grab overflow-auto overscroll-contain outline-none active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              unoptimized
              draggable={false}
              className="irene-line-art m-auto max-w-none shrink-0 p-8 select-none"
              style={{ width: zoom, height: "auto" }}
            />
          </div>
        </dialog>
      ) : null}
    </>
  );
}
