import { useEffect, useState } from "react";

import type { ImageAsset } from "@/lib/images";
import { cn } from "@/lib/utils";

import { ResponsiveImage } from "./responsive-image";

interface Props {
  images: readonly ImageAsset[];
  index: number;
  sizes: string;
  priority?: boolean;
  preloadIndex?: number | undefined;
  onImageReady?: (position: number) => void;
}

export function CrossfadeImage({
  images,
  index,
  sizes,
  priority = false,
  preloadIndex,
  onImageReady,
}: Props) {
  const [ready, setReady] = useState<ReadonlySet<number>>(() => new Set());
  const [frame, setFrame] = useState<{ current: number; previous: number | null }>({
    current: index,
    previous: null,
  });

  useEffect(() => {
    if (!ready.has(index)) return;
    setFrame((value) =>
      value.current === index ? value : { current: index, previous: value.current },
    );
  }, [index, ready]);

  const prepare = async (position: number, image: HTMLImageElement) => {
    await image.decode().catch(() => undefined);
    if (!image.naturalWidth) return;
    onImageReady?.(position);
    setReady((value) => (value.has(position) ? value : new Set(value).add(position)));
  };

  return (
    <div className="relative size-full">
      {images.map((image, position) => {
        const current = position === frame.current;
        const previous = position === frame.previous;
        const preloading = position === preloadIndex && position !== index && !current && !previous;
        if (!current && !previous && !preloading && position !== index && !ready.has(position)) {
          return null;
        }

        return (
          <ResponsiveImage
            key={image.src}
            image={image}
            sizes={sizes}
            loading={preloading || (position === 0 && !priority) ? "lazy" : "eager"}
            fetchPriority={position === 0 && priority ? "high" : preloading ? "low" : "auto"}
            aria-hidden={current ? undefined : true}
            className={cn(
              "pointer-events-none absolute inset-0 size-full select-none bg-surface",
              image.fit === "contain" ? "object-contain" : "object-cover",
              "transition-opacity duration-500 ease-gallery",
              current ? "z-20 opacity-100" : previous ? "z-10 opacity-100" : "opacity-0",
            )}
            ref={(element) => {
              if (element?.complete && !ready.has(position)) void prepare(position, element);
            }}
            onLoad={(event) => void prepare(position, event.currentTarget)}
          />
        );
      })}
    </div>
  );
}
