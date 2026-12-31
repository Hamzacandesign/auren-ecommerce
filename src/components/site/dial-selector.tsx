import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { getCollection, products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

import { CrossfadeImage } from "./crossfade-image";
import { btn } from "./styles";

const timepieceImages = products.map((product) => product.images[0]);
const rotationDelay = 2500;
// Match the timepiece-desktop variant in styles.css.
const desktopQuery = "(width >= 64rem) and (hover: hover), (width >= 90rem)";

function subscribeToLayout(onChange: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function isDesktopLayout() {
  return window.matchMedia(desktopQuery).matches;
}

export function DialSelector() {
  const isDesktop = useSyncExternalStore(subscribeToLayout, isDesktopLayout, () => true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const portrait = useRef<HTMLDivElement>(null);
  const readyImages = useRef(new Set<number>());
  const nextIndex = (activeIndex + 1) % products.length;
  const active = products[activeIndex];

  useEffect(() => {
    if (isDesktop || hasKeyboardFocus || !portrait.current) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const minimumVisible = 0.35;
    let visible = false;
    let timer: number | undefined;

    function syncRotation() {
      window.clearInterval(timer);
      if (!visible || reducedMotion.matches || document.hidden) return;
      timer = window.setInterval(() => {
        if (readyImages.current.has(nextIndex)) setActiveIndex(nextIndex);
      }, rotationDelay);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = (entry?.intersectionRatio ?? 0) >= minimumVisible;
        syncRotation();
      },
      { threshold: minimumVisible },
    );
    observer.observe(portrait.current);
    reducedMotion.addEventListener("change", syncRotation);
    document.addEventListener("visibilitychange", syncRotation);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncRotation);
      document.removeEventListener("visibilitychange", syncRotation);
    };
  }, [hasKeyboardFocus, isDesktop, nextIndex]);

  if (!active) return null;

  return (
    <div
      className="grid gap-8 sm:grid-cols-2 sm:items-center timepiece-desktop:grid-cols-12 timepiece-desktop:items-stretch timepiece-desktop:gap-10"
      onFocusCapture={(event) => {
        if (!isDesktop && event.target.matches(":focus-visible")) setHasKeyboardFocus(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasKeyboardFocus(false);
      }}
    >
      <ul
        aria-label="Select a timepiece"
        className="hidden timepiece-desktop:col-span-4 timepiece-desktop:block"
      >
        {products.map((p, i) => {
          const selected = i === activeIndex;
          return (
            <li key={p.id} className="border-b border-border first:border-t">
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveIndex(i)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActiveIndex(i);
                }}
                onFocus={() => setActiveIndex(i)}
                className={cn(
                  "group flex w-full cursor-pointer items-center gap-4 py-5 text-left transition-colors duration-300",
                  selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="display min-w-0 flex-1 text-[1.75rem]">{p.name}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-px w-9 shrink-0 origin-left bg-bronze transition-transform duration-500 ease-gallery",
                    selected ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <div ref={portrait} className="timepiece-desktop:col-span-5">
        <Link
          to="/watches/$slug"
          params={{ slug: active.slug }}
          className="block aspect-[4/5] overflow-hidden bg-surface"
          aria-label={`View ${active.name}`}
        >
          <CrossfadeImage
            images={timepieceImages}
            index={activeIndex}
            sizes="(min-width: 90rem) 34rem, (min-width: 64rem) and (hover: hover) 38vw, (min-width: 40rem) 44vw, 92vw"
            preloadIndex={isDesktop ? undefined : nextIndex}
            onImageReady={(index) => readyImages.current.add(index)}
          />
        </Link>
      </div>

      <div className="flex flex-col timepiece-desktop:col-span-3 timepiece-desktop:pt-5">
        <p role="status" aria-live={isDesktop ? undefined : "off"} className="sr-only">
          {active.name} selected
        </p>
        <p className="eyebrow text-muted-foreground">
          {isDesktop ? (
            <>
              {getCollection(active.collection).name} · {active.reference}
            </>
          ) : (
            active.name
          )}
        </p>
        <p className="display mt-4 text-3xl">{active.tagline}</p>
        <dl className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
          <div className="flex justify-between gap-6">
            <dt className="text-muted-foreground">Dial</dt>
            <dd className="text-right">{active.dialColour}</dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt className="text-muted-foreground">Strap</dt>
            <dd className="text-right">{active.strapMaterial}</dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt className="text-muted-foreground">Price</dt>
            <dd className="text-right tabular-nums">{formatPrice(active.price)}</dd>
          </div>
        </dl>
        <Link
          to="/watches/$slug"
          params={{ slug: active.slug }}
          className={`${btn.primary} mt-8 timepiece-desktop:mt-auto`}
        >
          View watch <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
