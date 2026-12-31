import type { ComponentProps } from "react";

import type { ImageAsset } from "@/lib/images";

type Props = Omit<ComponentProps<"img">, "src" | "srcSet" | "width" | "height"> & {
  image: ImageAsset;
};

export function ResponsiveImage({ image, alt = image.alt, decoding = "async", ...props }: Props) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      width={image.width}
      height={image.height}
      alt={alt}
      decoding={decoding}
      {...props}
    />
  );
}
