import { describe, expect, it } from "vitest";

import {
  catalogue,
  getCatalogueWatchBySlug,
  getProductBySlug,
  isProduct,
  products,
} from "@/data/products";
import {
  addLine,
  cartCount,
  cartSubtotal,
  normalizeCart,
  parseCatalogueSearch,
  queryProducts,
  removeLine,
  resolveLines,
  setLineQuantity,
  toggleWishlist,
  lineKey,
  MAX_QUANTITY,
} from "@/lib/shop";

const ivory = "p-meridian-ivory";
const slate = "p-vesper-slate";

describe("cart", () => {
  it("merges the same product and variant into one line", () => {
    let cart = addLine([], { productId: ivory, variantId: "regular", quantity: 1 });
    cart = addLine(cart, { productId: ivory, variantId: "regular", quantity: 2 });
    expect(cart).toEqual([{ productId: ivory, variantId: "regular", quantity: 3 }]);
  });

  it("keeps different variants of one product as separate lines", () => {
    let cart = addLine([], { productId: ivory, variantId: "regular", quantity: 1 });
    cart = addLine(cart, { productId: ivory, variantId: "short", quantity: 1 });
    expect(cart).toHaveLength(2);
    expect(cartCount(cart)).toBe(2);
  });

  it("caps a line at the maximum quantity", () => {
    const cart = addLine([], { productId: ivory, variantId: "regular", quantity: 99 });
    expect(cart[0]?.quantity).toBe(MAX_QUANTITY);
  });

  it("removes a line when its quantity is set to zero", () => {
    const cart = addLine([], { productId: ivory, variantId: "regular", quantity: 2 });
    expect(setLineQuantity(cart, lineKey(ivory, "regular"), 0)).toEqual([]);
    expect(removeLine(cart, lineKey(ivory, "regular"))).toEqual([]);
  });

  it("calculates the subtotal from base price, variant surcharge and quantity", () => {
    // Meridian 38 Ivory €1,480 x 2, Vesper 36 Slate €1,290 + €160 display caseback x 1
    const cart = [
      { productId: ivory, variantId: "regular", quantity: 2 },
      { productId: slate, variantId: "display", quantity: 1 },
    ];
    expect(cartSubtotal(resolveLines(cart, products))).toBe(1480 * 2 + 1290 + 160);
  });

  it("ignores lines whose product no longer exists", () => {
    expect(resolveLines([{ productId: "gone", variantId: "x", quantity: 1 }], products)).toEqual(
      [],
    );
  });

  it("normalizes legacy bags with retired variants and oversized duplicate quantities", () => {
    const restored = normalizeCart(
      [
        { productId: ivory, variantId: "retired", quantity: 3 },
        { productId: ivory, variantId: "regular", quantity: 4 },
        { productId: "retired-watch", variantId: "regular", quantity: 1 },
      ],
      products,
    );
    expect(restored).toEqual([{ productId: ivory, variantId: "regular", quantity: MAX_QUANTITY }]);
  });

  it.each(
    products.flatMap((product) =>
      product.variants.map((variant) => ({
        watch: product.name,
        option: variant.label,
        product,
        variant,
      })),
    ),
  )("prices $watch with $option at the quantity limit", ({ product, variant }) => {
    const cart = addLine(
      addLine([], { productId: product.id, variantId: variant.id, quantity: 2 }),
      { productId: product.id, variantId: variant.id, quantity: MAX_QUANTITY },
    );
    const lines = resolveLines(cart, products);
    expect(lines[0]?.variant).toBe(variant);
    expect(cartCount(cart)).toBe(MAX_QUANTITY);
    expect(cartSubtotal(lines)).toBe((product.price + variant.priceDelta) * MAX_QUANTITY);
  });
});

describe("wishlist", () => {
  it("adds then removes a product", () => {
    const added = toggleWishlist([], ivory);
    expect(added).toEqual([ivory]);
    expect(toggleWishlist(added, ivory)).toEqual([]);
  });
});

describe("catalogue query", () => {
  it("filters by collection", () => {
    const result = queryProducts(products, { collection: "atlas" });
    expect(result.map((p) => p.collection)).toEqual(["atlas", "atlas"]);
  });

  it("searches by name and dial colour", () => {
    expect(queryProducts(products, { q: "navy" }).map((p) => p.slug)).toEqual([
      "atlas-diver-40-navy",
    ]);
    expect(queryProducts(products, { q: "zzz" })).toEqual([]);
  });

  it("matches an optional strap within the selected collection", () => {
    expect(
      queryProducts(products, { q: "navy rubber", collection: "atlas" }).map((p) => p.slug),
    ).toEqual(["atlas-diver-40-navy"]);
  });

  it("normalizes numeric direct searches and ignores malformed parameters", () => {
    expect(parseCatalogueSearch({ q: 123, sort: ["price-desc"], collection: true })).toEqual({
      q: "123",
      collection: undefined,
      sort: undefined,
    });
    expect(parseCatalogueSearch({ q: { nested: true } }).q).toBeUndefined();
  });

  it("sorts by price in both directions", () => {
    const asc = queryProducts(products, { sort: "price-asc" }).map((p) => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    const desc = queryProducts(products, { sort: "price-desc" }).map((p) => p.price);
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
  });

  it("finds design previews within the existing collection filters", () => {
    const matches = queryProducts(catalogue, { collection: "vesper", q: "pearl mesh" });
    expect(matches.map((watch) => watch.slug)).toEqual(["vesper-pearl-mesh"]);
    expect(getCatalogueWatchBySlug("vesper-pearl-mesh")).toBe(matches[0]);
    expect(getProductBySlug("vesper-pearl-mesh")).toBeUndefined();
  });

  it.each(["price-asc", "price-desc"])(
    "keeps design previews after the priced watches when sorting %s",
    (sort) => {
      const sorted = queryProducts(catalogue, { sort });
      expect(sorted.slice(0, products.length)).toEqual(queryProducts(products, { sort }));
      expect(sorted.slice(products.length)).toEqual(catalogue.filter((watch) => !isProduct(watch)));
    },
  );
});
