import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Maximize2, Minus, Plus, X } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";

import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { ImageAsset } from "@/lib/images";
import { cn } from "@/lib/utils";

import { CrossfadeImage } from "./crossfade-image";
import { ResponsiveImage } from "./responsive-image";

interface Props {
  name: string;
  images: readonly [ImageAsset, ...ImageAsset[]];
}

const iconButton =
  "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-foreground";

export function ProductGallery({ name, images }: Props) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const touchStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const handledTouch = useRef(false);
  const photo = images[index] ?? images[0];
  const position = `${index + 1} of ${images.length}`;

  const step = (direction: -1 | 1) => {
    setIndex((current) => (current + direction + images.length) % images.length);
    setZoomed(false);
  };

  const startSwipe = (event: PointerEvent<HTMLElement>) => {
    handledTouch.current = false;
    touchStart.current =
      event.pointerType === "touch" && event.isPrimary
        ? { id: event.pointerId, x: event.clientX, y: event.clientY }
        : null;
  };

  const endSwipe = (event: PointerEvent<HTMLElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || start.id !== event.pointerId) return undefined;
    const horizontal = event.clientX - start.x;
    const vertical = event.clientY - start.y;
    if (
      images.length > 1 &&
      Math.abs(horizontal) >= 44 &&
      Math.abs(horizontal) > Math.abs(vertical) * 1.35
    ) {
      step(horizontal < 0 ? 1 : -1);
      return "swipe";
    }

    return Math.hypot(horizontal, vertical) <= 10 ? "tap" : undefined;
  };

  return (
    <section aria-label="Product images" className="min-w-0 md:col-span-7">
      <div className="md:sticky md:top-20 lg:grid lg:grid-cols-[4.5rem_minmax(0,1fr)] lg:gap-4">
        <Dialog
          open={open}
          onOpenChange={(value) => {
            setOpen(value);
            if (!value) setZoomed(false);
          }}
        >
          <div className="min-w-0 lg:order-2">
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label={`Enlarge ${name}, image ${position}`}
                className="product-image-trigger gallery-swipe relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-surface"
                onPointerDown={startSwipe}
                onPointerUp={(event) => {
                  const gesture = endSwipe(event);
                  handledTouch.current = Boolean(gesture);
                  if (gesture === "tap") setOpen(true);
                }}
                onPointerCancel={() => (touchStart.current = null)}
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse") return;
                  const element = event.currentTarget;
                  const bounds = element.getBoundingClientRect();
                  element.style.setProperty(
                    "--zoom-x",
                    `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
                  );
                  element.style.setProperty(
                    "--zoom-y",
                    `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
                  );
                }}
                onClickCapture={(event) => {
                  if (!handledTouch.current || event.detail === 0) return;
                  handledTouch.current = false;
                  event.preventDefault();
                  event.stopPropagation();
                }}
              >
                <div className="product-image-frame size-full">
                  <CrossfadeImage
                    images={images}
                    index={index}
                    sizes="(min-width: 90rem) 44rem, (min-width: 64rem) 47vw, (min-width: 48rem) 55vw, 92vw"
                    priority
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 z-30 grid size-11 place-items-center border border-border bg-background/95 text-foreground"
                >
                  <Maximize2 size={17} strokeWidth={1.5} />
                </span>
              </button>
            </DialogTrigger>
          </div>

          <DialogPortal>
            <DialogOverlay className="bg-ink/85" />
            <DialogPrimitive.Content
              className="fixed inset-x-3 top-1/2 z-50 mx-auto flex max-h-[calc(100dvh-1.5rem)] max-w-5xl -translate-y-1/2 flex-col overflow-hidden border border-border bg-background text-foreground sm:inset-x-6"
              onKeyDown={(event) => {
                if (zoomed || images.length < 2) return;
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  step(event.key === "ArrowLeft" ? -1 : 1);
                }
              }}
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border p-3 sm:px-5">
                <DialogTitle className="display text-xl sm:text-2xl">{name}</DialogTitle>
                <DialogClose aria-label="Close image viewer" className={iconButton}>
                  <X size={19} strokeWidth={1.5} />
                </DialogClose>
              </div>
              <DialogDescription className="sr-only">
                {images.length > 1 ? "Use the arrows to view photos. " : ""}
                Zoom in to inspect details.
              </DialogDescription>
              <div
                aria-label={zoomed ? "Zoomed photo, scroll to pan" : undefined}
                role={zoomed ? "region" : undefined}
                tabIndex={zoomed ? 0 : undefined}
                className={cn("min-h-0 overflow-auto bg-surface", !zoomed && "gallery-swipe")}
                onPointerDown={zoomed ? undefined : startSwipe}
                onPointerUp={zoomed ? undefined : endSwipe}
                onPointerCancel={() => (touchStart.current = null)}
              >
                <div className={cn("grid place-items-center", zoomed && "w-[170%]")}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    className={cn(
                      "block select-none object-contain",
                      zoomed
                        ? "h-auto w-full max-w-none"
                        : "h-auto max-h-[68svh] w-auto max-w-full",
                    )}
                    draggable={false}
                  />
                </div>
              </div>
              <div className="flex shrink-0 items-center justify-between gap-2 border-t border-border p-3 sm:px-5">
                <div className="flex items-center gap-2 sm:gap-3">
                  {images.length > 1 ? (
                    <button
                      type="button"
                      aria-label="Previous image"
                      className={iconButton}
                      onClick={() => step(-1)}
                    >
                      <ArrowLeft size={17} strokeWidth={1.5} />
                    </button>
                  ) : null}
                  <p
                    role="status"
                    className="whitespace-nowrap text-xs tabular-nums text-muted-foreground"
                  >
                    {position}
                  </p>
                  {images.length > 1 ? (
                    <button
                      type="button"
                      aria-label="Next image"
                      className={iconButton}
                      onClick={() => step(1)}
                    >
                      <ArrowRight size={17} strokeWidth={1.5} />
                    </button>
                  ) : null}
                </div>
                <button
                  type="button"
                  className={cn(iconButton, "w-auto gap-2 px-2.5 text-xs sm:px-3")}
                  onClick={() => setZoomed((value) => !value)}
                >
                  {zoomed ? <Minus size={16} /> : <Plus size={16} />}
                  {zoomed ? "Zoom out" : "Zoom in"}
                </button>
              </div>
            </DialogPrimitive.Content>
          </DialogPortal>
        </Dialog>

        <ul
          aria-label="Choose a product image"
          className="-mx-1 mt-2 flex min-w-0 gap-3 overflow-x-auto px-1 py-1 lg:order-1 lg:mt-0 lg:flex-col lg:overflow-visible"
        >
          {images.map((image, i) => (
            <li key={image.src} className="shrink-0">
              <button
                type="button"
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => setIndex(i)}
                className={cn(
                  "block aspect-[4/5] w-16 cursor-pointer overflow-hidden border bg-surface transition-colors lg:w-full",
                  i === index ? "border-foreground" : "border-transparent hover:border-input",
                )}
              >
                <ResponsiveImage
                  image={image}
                  alt=""
                  sizes="72px"
                  loading="lazy"
                  className={cn(
                    "size-full",
                    image.fit === "contain" ? "object-contain" : "object-cover",
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
