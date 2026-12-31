import type { CatalogueWatch, Product, ProductVariant } from "@/data/products";

/** Pure cart, wishlist and catalogue logic. No React, no storage. */

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface ResolvedLine {
  key: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export const MAX_QUANTITY = 5;

export type SortOption = "featured" | "price-asc" | "price-desc";

export function lineKey(productId: string, variantId: string): string {
  return `${productId}::${variantId}`;
}

function clampQuantity(quantity: number): number {
  return Number.isFinite(quantity) ? Math.max(1, Math.min(MAX_QUANTITY, Math.round(quantity))) : 1;
}

/** Adds to an existing line for the same product + variant, or appends one. */
export function addLine(cart: CartLine[], line: CartLine): CartLine[] {
  const key = lineKey(line.productId, line.variantId);
  const existing = cart.find((l) => lineKey(l.productId, l.variantId) === key);
  if (!existing) return [...cart, { ...line, quantity: clampQuantity(line.quantity) }];
  return cart.map((l) =>
    l === existing ? { ...l, quantity: clampQuantity(l.quantity + line.quantity) } : l,
  );
}

/** Sets a line's quantity; zero or less removes the line. */
export function setLineQuantity(cart: CartLine[], key: string, quantity: number): CartLine[] {
  if (quantity <= 0) return removeLine(cart, key);
  return cart.map((l) =>
    lineKey(l.productId, l.variantId) === key ? { ...l, quantity: clampQuantity(quantity) } : l,
  );
}

export function removeLine(cart: CartLine[], key: string): CartLine[] {
  return cart.filter((l) => lineKey(l.productId, l.variantId) !== key);
}

export function normalizeCart(cart: CartLine[], catalogue: Product[]): CartLine[] {
  let result: CartLine[] = [];
  for (const line of cart) {
    const product = catalogue.find((watch) => watch.id === line.productId);
    if (!product || !Number.isFinite(line.quantity) || line.quantity < 1) continue;

    const variant =
      product.variants.find((option) => option.id === line.variantId) ?? product.variants[0];
    result = addLine(result, { ...line, variantId: variant.id });
  }
  return result;
}

/** Joins cart lines with catalogue data; lines for unknown products are dropped. */
export function resolveLines(cart: CartLine[], catalogue: Product[]): ResolvedLine[] {
  const lines: ResolvedLine[] = [];
  for (const line of cart) {
    const product = catalogue.find((p) => p.id === line.productId);
    if (!product) continue;
    const variant = product.variants.find((v) => v.id === line.variantId) ?? product.variants[0];
    const unitPrice = product.price + variant.priceDelta;
    lines.push({
      key: lineKey(product.id, variant.id),
      product,
      variant,
      quantity: line.quantity,
      unitPrice,
      lineTotal: unitPrice * line.quantity,
    });
  }
  return lines;
}

export function cartSubtotal(lines: ResolvedLine[]): number {
  return lines.reduce((sum, l) => sum + l.lineTotal, 0);
}

export function cartCount(cart: CartLine[]): number {
  return cart.reduce((sum, l) => sum + l.quantity, 0);
}

export function toggleWishlist(wishlist: string[], productId: string): string[] {
  return wishlist.includes(productId)
    ? wishlist.filter((id) => id !== productId)
    : [...wishlist, productId];
}

export interface CatalogueQuery {
  q?: string | undefined;
  collection?: string | undefined;
  sort?: string | undefined;
}

export function parseCatalogueSearch(search: Record<string, unknown>): CatalogueQuery {
  const { q, collection, sort } = search;
  const text =
    typeof q === "string" || typeof q === "number" || typeof q === "boolean"
      ? String(q).slice(0, 120)
      : undefined;

  return {
    q: text || undefined,
    collection: typeof collection === "string" ? collection : undefined,
    sort: typeof sort === "string" ? sort : undefined,
  };
}

/** Search (name, collection, dial, strap), collection filter and price sort. */
export function queryProducts<T extends CatalogueWatch>(
  catalogue: T[],
  query: CatalogueQuery,
): T[] {
  const term = (query.q ?? "").trim().toLowerCase();
  const result = catalogue.filter((p) => {
    if (query.collection && p.collection !== query.collection) return false;
    if (!term) return true;
    const configurationTerms =
      "price" in p ? [p.reference, ...p.variants.map((variant) => variant.label)] : [];
    const haystack = [p.name, p.collection, p.dialColour, p.strapMaterial, ...configurationTerms]
      .join(" ")
      .toLowerCase();
    return term.split(/\s+/).every((word) => haystack.includes(word));
  });
  if (query.sort === "price-asc" || query.sort === "price-desc") {
    const direction = query.sort === "price-asc" ? 1 : -1;
    result.sort((a, b) => {
      if (!("price" in a)) return "price" in b ? 1 : 0;
      if (!("price" in b)) return -1;
      return direction * (a.price - b.price);
    });
  }
  return result;
}
