import { atelierPhoto, watchPhoto, type ImageAsset } from "@/lib/images";

/**
 * AUREN is a fictional brand. Every product, price and specification in this
 * file is illustrative sample content for a demonstration project.
 */

export type CollectionId = "meridian" | "atlas" | "vesper";

export interface Collection {
  id: CollectionId;
  name: string;
  descriptor: string;
  blurb: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  /** Added to the base price, in whole euros. */
  priceDelta: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

interface WatchDesign {
  id: string;
  slug: string;
  name: string;
  collection: CollectionId;
  tagline: string;
  description: string;
  images: [ImageAsset, ...ImageAsset[]];
  dialColour: string;
  strapMaterial: string;
}

export interface Product extends WatchDesign {
  reference: string;
  /** Base price in whole euros. */
  price: number;
  caseDimensions: string;
  /** Illustrative only; not measurements of a real watch. */
  specs: ProductSpec[];
  variantLabel: string;
  variants: [ProductVariant, ...ProductVariant[]];
}

export interface DesignPreview extends WatchDesign {
  kind: "preview";
  hoverImageIndex?: number;
}

export type CatalogueWatch = Product | DesignPreview;

export function isProduct(watch: CatalogueWatch): watch is Product {
  return "price" in watch;
}

export const collections: Collection[] = [
  {
    id: "meridian",
    name: "Meridian",
    descriptor: "Everyday dress",
    blurb: "A slim round case, a small seconds and nothing that asks for attention.",
  },
  {
    id: "atlas",
    name: "Atlas",
    descriptor: "Tool and sport",
    blurb: "Brushed steel, legible dials and cases built to be worn hard.",
  },
  {
    id: "vesper",
    name: "Vesper",
    descriptor: "Evening",
    blurb: "Thin, quiet watches that slip under a cuff and stay there.",
  },
];

const strapLengths: [ProductVariant, ...ProductVariant[]] = [
  { id: "regular", label: "Regular strap · 115 / 75 mm", priceDelta: 0 },
  { id: "short", label: "Short strap · 105 / 70 mm", priceDelta: 0 },
  { id: "long", label: "Long strap · 125 / 80 mm", priceDelta: 0 },
];

export const products: Product[] = [
  {
    id: "p-meridian-ivory",
    slug: "meridian-38-ivory",
    name: "Meridian 38 Ivory",
    reference: "AU-M38-01",
    collection: "meridian",
    price: 1480,
    tagline: "The founding proportion: 38 millimetres, a small seconds, an ivory dial.",
    description:
      "Meridian is the watch the rest of the collection is measured against. A matte ivory dial carries slender applied batons and leaf hands, with a recessed small seconds at six. The polished steel case is slim enough to disappear under a shirt cuff and the tan leather strap is left to darken with wear.",
    images: [
      watchPhoto("meridian-ivory", "Meridian 38 Ivory, front view with ivory dial and tan strap"),
      watchPhoto("meridian-ivory-2", "Meridian 38 Ivory worn beside a linen shirt cuff"),
    ],
    dialColour: "Matte ivory",
    strapMaterial: "Tan vegetable-tanned leather",
    caseDimensions: "38 mm diameter · 8.9 mm height · 45 mm lug to lug",
    specs: [
      { label: "Movement", value: "Hand-wound mechanical, small seconds" },
      { label: "Power reserve", value: "Approx. 42 hours" },
      { label: "Case", value: "Polished stainless steel" },
      { label: "Crystal", value: "Domed sapphire" },
      { label: "Water resistance", value: "3 bar / 30 m" },
      { label: "Lug width", value: "19 mm" },
    ],
    variantLabel: "Strap length",
    variants: strapLengths,
  },
  {
    id: "p-meridian-onyx",
    slug: "meridian-38-onyx",
    name: "Meridian 38 Onyx",
    reference: "AU-M38-02",
    collection: "meridian",
    price: 1480,
    tagline: "The same case, turned to evening: matte black and polished steel.",
    description:
      "Onyx keeps every line of the Meridian and reverses its light. The dial is a deep matte black that swallows reflections, so the polished batons and leaf hands read at a glance. It is paired with a smooth black calf strap with tonal stitching.",
    images: [
      watchPhoto("meridian-onyx", "Meridian 38 Onyx, front view with black dial and leather strap"),
      watchPhoto("meridian-onyx-2", "Meridian 38 Onyx on dark slate, showing the case profile"),
    ],
    dialColour: "Matte black",
    strapMaterial: "Black calf leather",
    caseDimensions: "38 mm diameter · 8.9 mm height · 45 mm lug to lug",
    specs: [
      { label: "Movement", value: "Hand-wound mechanical, small seconds" },
      { label: "Power reserve", value: "Approx. 42 hours" },
      { label: "Case", value: "Polished stainless steel" },
      { label: "Crystal", value: "Domed sapphire" },
      { label: "Water resistance", value: "3 bar / 30 m" },
      { label: "Lug width", value: "19 mm" },
    ],
    variantLabel: "Strap length",
    variants: strapLengths,
  },
  {
    id: "p-atlas-diver",
    slug: "atlas-diver-40-navy",
    name: "Atlas Diver 40 Navy",
    reference: "AU-A40-01",
    collection: "atlas",
    price: 1950,
    tagline: "A dive watch drawn with restraint: navy sunburst, brushed steel.",
    description:
      "The Atlas Diver is built around legibility. Round and baton markers sit on a navy sunburst dial, framed by a unidirectional bezel with a matching insert. The brushed case and three-link bracelet are finished to hide the marks of real use rather than to avoid them.",
    images: [
      watchPhoto(
        "atlas-diver",
        "Atlas Diver 40 Navy, front view with navy dial and steel bracelet",
      ),
      watchPhoto("atlas-diver-2", "Atlas Diver 40 Navy on wet sea rock with water droplets"),
    ],
    dialColour: "Navy sunburst",
    strapMaterial: "Brushed stainless steel bracelet",
    caseDimensions: "40 mm diameter · 12.4 mm height · 47 mm lug to lug",
    specs: [
      { label: "Movement", value: "Automatic mechanical" },
      { label: "Power reserve", value: "Approx. 60 hours" },
      { label: "Case", value: "Brushed stainless steel, screw-down crown" },
      { label: "Bezel", value: "Unidirectional, 120 clicks" },
      { label: "Crystal", value: "Flat sapphire" },
      { label: "Water resistance", value: "20 bar / 200 m" },
    ],
    variantLabel: "Configuration",
    variants: [
      { id: "bracelet", label: "Steel bracelet", priceDelta: 0 },
      { id: "bracelet-rubber", label: "Steel bracelet + spare navy rubber strap", priceDelta: 90 },
    ],
  },
  {
    id: "p-atlas-chrono",
    slug: "atlas-chronograph-41-forest",
    name: "Atlas Chronograph 41 Forest",
    reference: "AU-A41-02",
    collection: "atlas",
    price: 2640,
    tagline: "Two registers, pump pushers and a forest green dial.",
    description:
      "A two-register chronograph in the classic layout: running seconds at nine, a thirty-minute counter at three and a tachymeter scale on the outer ring. The forest green sunburst dial shifts from near-black to bright moss as the light moves across it.",
    images: [
      watchPhoto("atlas-chrono", "Atlas Chronograph 41 Forest with two subdials and a brown strap"),
      watchPhoto("atlas-chrono-2", "Atlas Chronograph 41 Forest on tan leather driving gloves"),
    ],
    dialColour: "Forest green sunburst",
    strapMaterial: "Dark brown leather, cream stitching",
    caseDimensions: "41 mm diameter · 13.6 mm height · 48 mm lug to lug",
    specs: [
      { label: "Movement", value: "Hand-wound mechanical chronograph" },
      { label: "Power reserve", value: "Approx. 48 hours" },
      { label: "Case", value: "Brushed stainless steel, pump pushers" },
      { label: "Functions", value: "Hours, minutes, small seconds, 30-minute counter" },
      { label: "Crystal", value: "Box sapphire" },
      { label: "Water resistance", value: "5 bar / 50 m" },
    ],
    variantLabel: "Strap length",
    variants: strapLengths,
  },
  {
    id: "p-vesper-champagne",
    slug: "vesper-rectangle-champagne",
    name: "Vesper Rectangle Champagne",
    reference: "AU-V26-01",
    collection: "vesper",
    price: 1720,
    tagline: "A rectangular case, Roman numerals and blued hands.",
    description:
      "The Vesper Rectangle is the most formal watch in the collection. A champagne satin dial with printed Roman numerals sits in a slim gold-tone case, read by a pair of heat-blued sword hands. The burgundy strap is the only strong colour, and it is meant to be.",
    images: [
      watchPhoto(
        "vesper-champagne",
        "Vesper Rectangle Champagne with gold-tone case and burgundy strap",
      ),
      watchPhoto("vesper-champagne-2", "Vesper Rectangle Champagne beneath a navy jacket cuff"),
    ],
    dialColour: "Champagne satin",
    strapMaterial: "Burgundy calf leather",
    caseDimensions: "26 mm width · 34 mm length · 7.2 mm height",
    specs: [
      { label: "Movement", value: "Hand-wound mechanical" },
      { label: "Power reserve", value: "Approx. 38 hours" },
      { label: "Case", value: "Gold-tone PVD on stainless steel" },
      { label: "Hands", value: "Heat-blued steel" },
      { label: "Crystal", value: "Flat sapphire" },
      { label: "Water resistance", value: "3 bar / 30 m" },
    ],
    variantLabel: "Strap length",
    variants: strapLengths,
  },
  {
    id: "p-vesper-slate",
    slug: "vesper-36-slate",
    name: "Vesper 36 Slate",
    reference: "AU-V36-02",
    collection: "vesper",
    price: 1290,
    tagline: "Two hands, twelve dots and a case under seven millimetres.",
    description:
      "Vesper 36 removes everything it can. There is no seconds hand and no numerals: only twelve applied dots on a vertically brushed slate dial. The polished case is the thinnest AUREN draws, carried on a fine Milanese mesh bracelet that adjusts without tools.",
    images: [
      watchPhoto(
        "vesper-slate",
        "Vesper 36 Slate with a grey dial, dot markers and steel mesh bracelet",
      ),
      watchPhoto(
        "vesper-slate-2",
        "Vesper 36 Slate over a travertine block, showing the thin case",
      ),
    ],
    dialColour: "Brushed slate grey",
    strapMaterial: "Steel Milanese mesh",
    caseDimensions: "36 mm diameter · 6.8 mm height · 42 mm lug to lug",
    specs: [
      { label: "Movement", value: "Hand-wound mechanical, two hands" },
      { label: "Power reserve", value: "Approx. 40 hours" },
      { label: "Case", value: "Polished stainless steel" },
      { label: "Bracelet", value: "Milanese mesh, sliding clasp" },
      { label: "Crystal", value: "Flat sapphire" },
      { label: "Water resistance", value: "3 bar / 30 m" },
    ],
    variantLabel: "Caseback",
    variants: [
      { id: "closed", label: "Closed steel caseback", priceDelta: 0 },
      { id: "display", label: "Sapphire display caseback", priceDelta: 160 },
    ],
  },
];

const designPreviews: DesignPreview[] = [
  {
    kind: "preview",
    id: "design-meridian-black-gold",
    slug: "meridian-black-gold",
    name: "Meridian Black & Gold",
    collection: "meridian",
    tagline: "A black dial framed in warm gold tones.",
    description:
      "Slender gold-tone markers stand out against the black dial. A matching crown and a black strap repeat the contrast around the case.",
    images: [
      atelierPhoto(
        "meridian-black-gold-studio",
        "Round gold-tone watch with a black dial and strap",
      ),
      atelierPhoto("meridian-black-gold-on-wrist", "Meridian Black & Gold worn with a black dress"),
      atelierPhoto(
        "meridian-black-gold-dial-detail",
        "Close-up of the gold-tone case, crown and baton markers on the black dial",
        1440,
      ),
      atelierPhoto("meridian-black-gold-on-stone", "Meridian Black & Gold standing on pale stone"),
    ],
    dialColour: "Black with gold-tone markers",
    strapMaterial: "Black strap",
    hoverImageIndex: 1,
  },
  {
    kind: "preview",
    id: "design-atlas-onyx-bracelet",
    slug: "atlas-onyx-bracelet",
    name: "Atlas Onyx Bracelet",
    collection: "atlas",
    tagline: "A black dial and a brushed, silver-tone bracelet.",
    description:
      "The bracelet follows the angular lines of the case. A double marker at twelve gives the black dial a clear point of orientation.",
    images: [
      atelierPhoto(
        "atlas-onyx-bracelet-studio",
        "Black-dial Atlas watch on a brushed silver-tone link bracelet",
      ),
      atelierPhoto(
        "atlas-onyx-bracelet-on-wrist",
        "Atlas Onyx Bracelet worn with a white shirt and dark jacket",
      ),
    ],
    dialColour: "Black",
    strapMaterial: "Silver-tone link bracelet",
    hoverImageIndex: 1,
  },
  {
    kind: "preview",
    id: "design-atlas-navy-chronograph",
    slug: "atlas-navy-chronograph",
    name: "Atlas Navy Chronograph",
    collection: "atlas",
    tagline: "Three registers set into a deep blue dial.",
    description:
      "The blue dial brings three smaller registers into the same field of colour. Silver-tone markers, case and bracelet frame the dial.",
    images: [
      atelierPhoto(
        "atlas-navy-chronograph-studio",
        "Navy watch dial with three subdials on a silver-tone link bracelet",
      ),
      atelierPhoto(
        "atlas-navy-chronograph-on-wrist",
        "Atlas Navy Chronograph worn with a navy shirt and grey jacket",
      ),
    ],
    dialColour: "Navy with three subdials",
    strapMaterial: "Silver-tone link bracelet",
    hoverImageIndex: 1,
  },
  {
    kind: "preview",
    id: "design-atlas-emerald-bracelet",
    slug: "atlas-emerald-bracelet",
    name: "Atlas Emerald Bracelet",
    collection: "atlas",
    tagline: "An emerald dial set against a brushed bracelet.",
    description:
      "An emerald dial catches the light around its silver-tone markers, with a square date window at three. The case flows into a matching link bracelet.",
    images: [
      atelierPhoto(
        "atlas-emerald-bracelet-studio",
        "Emerald watch dial with a date window on a silver-tone link bracelet",
      ),
      atelierPhoto(
        "atlas-emerald-bracelet-presentation",
        "Atlas Emerald Bracelet displayed inside a dark presentation box",
        1080,
        "contain",
      ),
    ],
    dialColour: "Emerald green",
    strapMaterial: "Silver-tone link bracelet",
  },
  {
    kind: "preview",
    id: "design-vesper-rose-bracelet",
    slug: "vesper-rose-bracelet",
    name: "Vesper Rose Bracelet",
    collection: "vesper",
    tagline: "Rose tones around a light, iridescent dial.",
    description:
      "A light dial with a pearly sheen brings out the warm tones of the case and bracelet. Slim baton markers carry the same rose colour.",
    images: [
      atelierPhoto(
        "vesper-rose-bracelet-studio",
        "Rose-tone watch and link bracelet with a light, iridescent dial",
      ),
      atelierPhoto(
        "vesper-rose-bracelet-on-wrist",
        "Vesper Rose Bracelet worn with a champagne silk dress",
      ),
      atelierPhoto(
        "vesper-rose-bracelet-colonnade",
        "Vesper Rose Bracelet worn with an ivory blouse in a sunlit colonnade",
        810,
        "contain",
      ),
    ],
    dialColour: "Light iridescent",
    strapMaterial: "Rose-tone link bracelet",
    hoverImageIndex: 1,
  },
  {
    kind: "preview",
    id: "design-vesper-pearl-mesh",
    slug: "vesper-pearl-mesh",
    name: "Vesper Pearl Mesh",
    collection: "vesper",
    tagline: "A pale dial on a fine silver-tone mesh bracelet.",
    description:
      "The dial has a pearly sheen and slim silver-tone markers. The mesh bracelet adds texture around the smooth, round case.",
    images: [
      atelierPhoto(
        "vesper-pearl-mesh-studio",
        "Pale watch dial with baton markers on a fine silver-tone mesh bracelet",
      ),
    ],
    dialColour: "Pearly white",
    strapMaterial: "Silver-tone mesh bracelet",
  },
];

export const catalogue: CatalogueWatch[] = [...products, ...designPreviews];

export function getCatalogueWatchBySlug(slug: string): CatalogueWatch | undefined {
  return catalogue.find((watch) => watch.slug === slug);
}

export function getCatalogueWatchById(id: string): CatalogueWatch | undefined {
  return catalogue.find((watch) => watch.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getCollection(id: CollectionId): Collection {
  return collections.find((c) => c.id === id) ?? { id, name: id, descriptor: "", blurb: "" };
}

/** Same collection first, then the rest, never the product itself. */
export function getRelatedProducts(product: WatchDesign, limit = 3): Product[] {
  const others = products.filter((p) => p.id !== product.id);
  const same = others.filter((p) => p.collection === product.collection);
  const rest = others.filter((p) => p.collection !== product.collection);
  return [...same, ...rest].slice(0, limit);
}
