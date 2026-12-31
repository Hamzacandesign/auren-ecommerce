export interface ImageAsset {
  src: string;
  srcSet: string;
  alt: string;
  width: number;
  height: number;
  fit?: "contain";
}

export function watchPhoto(name: string, alt: string, width = 1152, height = 1440): ImageAsset {
  const base = `/images/${name}`;
  const src = `${base}.webp`;
  return {
    src,
    srcSet: `${base}-480.webp 480w, ${base}-800.webp 800w, ${src} ${width}w`,
    alt,
    width,
    height,
  };
}

export function atelierPhoto(
  name: string,
  alt: string,
  height = 1802,
  fit?: ImageAsset["fit"],
): ImageAsset {
  const photo = watchPhoto(`atelier/${name}`, alt, 1440, height);
  return {
    ...photo,
    srcSet: `/images/atelier/${name}-200.webp 200w, ${photo.srcSet}`,
    ...(fit ? { fit } : {}),
  };
}
