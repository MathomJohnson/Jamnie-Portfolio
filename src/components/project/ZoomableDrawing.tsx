"use client";

import Image from "next/image";
import {
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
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
function zoomedWidth(width: number, height: number) {
  const sharp = width / Math.min(window.devicePixelRatio || 1, 2);
  const fitted = Math.min(window.innerWidth, (window.innerHeight * width) / height);
  return Math.round(Math.min(width, Math.max(sharp, fitted * 1.8)));
}

/** A drawing that opens whole on a full screen, then zooms in to be dragged around. */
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
  const movedRef = useRef(false);
  // The point of the drawing, from 0 to 1 each way, to keep in the middle once zoomed.
  const focusRef = useRef({ x: 0.5, y: 0.5 });
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.showModal();
    sheetRef.current?.focus();
  }, [open]);

  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet || zoom === null) return;
    sheet.scrollTo({
      left: focusRef.current.x * sheet.scrollWidth - sheet.clientWidth / 2,
      top: focusRef.current.y * sheet.scrollHeight - sheet.clientHeight / 2,
      behavior: "instant",
    });
  }, [zoom]);

  const zoomAt = (x: number, y: number) => {
    focusRef.current = { x, y };
    setZoom(zoomedWidth(width, height));
  };

  const close = () => {
    setOpen(false);
    setZoom(null);
  };

  // Touch already pans by scrolling; this gives a mouse the same.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    movedRef.current = false;
    if (zoom === null || event.pointerType !== "mouse" || event.button !== 0) return;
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
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 4) movedRef.current = true;
    event.currentTarget.scrollLeft = drag.left - dx;
    event.currentTarget.scrollTop = drag.top - dy;
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    if (movedRef.current) return;
    if (zoom !== null) return setZoom(null);
    const box = event.currentTarget.querySelector("img")?.getBoundingClientRect();
    if (!box) return;
    zoomAt((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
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
          onClose={close}
          className="m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-[var(--irene-bg)] text-[var(--irene-paper)] open:flex"
        >
          <div className="page-gutter shrink-0">
            <div className="flex h-[var(--header-h)] items-center justify-between border-b border-white/25">
              <p className="bodoni-text text-lg">{label}</p>
              <div className="flex items-center gap-7">
                <button
                  type="button"
                  onClick={() => (zoom === null ? zoomAt(0.5, 0.5) : setZoom(null))}
                  className="flex h-11 cursor-pointer items-center text-sm"
                >
                  {zoom === null ? "Zoom in" : "Show whole drawing"}
                </button>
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
          </div>
          <div
            ref={sheetRef}
            role="group"
            tabIndex={0}
            aria-label={`${label} drawing`}
            className={`flex min-h-0 flex-1 overscroll-contain outline-none ${
              zoom === null
                ? "cursor-zoom-in overflow-hidden"
                : "cursor-grab overflow-auto active:cursor-grabbing"
            }`}
            onClick={onClick}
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
              className={`irene-line-art m-auto select-none ${
                zoom === null ? "h-full w-full object-contain p-4 md:p-8" : "h-auto max-w-none shrink-0"
              }`}
              style={zoom === null ? undefined : { width: zoom }}
            />
          </div>
        </dialog>
      ) : null}
    </>
  );
}
