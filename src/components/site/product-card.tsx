import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { getCollection, isProduct, type CatalogueWatch } from "@/data/products";
import { formatPrice } from "@/lib/format";

import { ResponsiveImage } from "./responsive-image";
import { WishlistButton } from "./wishlist-button";

interface Props {
  product: CatalogueWatch;
  eager?: boolean;
  heading?: "h2" | "h3";
}

const sizes = "(min-width: 90rem) 26rem, (min-width: 64rem) 30vw, 46vw";

export function ProductCard({ product, eager = false, heading: Heading = "h3" }: Props) {
  const primary = product.images[0];
  const [alternateReady, setAlternateReady] = useState(false);
  const listed = isProduct(product);
  const secondary = listed
    ? product.images[1]
    : product.hoverImageIndex === undefined
      ? undefined
      : product.images[product.hoverImageIndex];
  const hasSurcharge = listed && product.variants.some((variant) => variant.priceDelta > 0);

  return (
    <article className="relative min-w-0">
      <Link to="/watches/$slug" params={{ slug: product.slug }} className="product-card-link block">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          <ResponsiveImage
            image={primary}
            alt=""
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            className="product-photo absolute inset-0 size-full object-cover"
          />
          {secondary ? (
            <ResponsiveImage
              image={secondary}
              sizes={sizes}
              alt=""
              aria-hidden="true"
              loading="lazy"
              data-ready={alternateReady}
              className="product-photo product-photo-secondary absolute inset-0 size-full object-cover"
              ref={(element) => {
                if (!alternateReady && element?.complete && element.naturalWidth)
                  setAlternateReady(true);
              }}
              onLoad={() => setAlternateReady(true)}
              onError={() => setAlternateReady(false)}
            />
          ) : null}
        </div>
        <div className="pt-4">
          <p className="eyebrow text-muted-foreground">{getCollection(product.collection).name}</p>
          <Heading className="display mt-2 text-xl md:text-2xl">{product.name}</Heading>
          {listed ? (
            <p className="mt-1.5 text-sm tabular-nums">
              {hasSurcharge ? "From " : ""}
              {formatPrice(product.price)}
            </p>
          ) : (
            <p className="mt-1.5 text-sm text-muted-foreground">Design preview</p>
          )}
        </div>
      </Link>
      <WishlistButton
        productId={product.id}
        productName={product.name}
        className="absolute right-1 top-1"
      />
    </article>
  );
}
