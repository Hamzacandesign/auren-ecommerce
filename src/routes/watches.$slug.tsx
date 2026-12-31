import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useState, type ReactNode } from "react";

import { ProductCard } from "@/components/site/product-card";
import { ProductGallery } from "@/components/site/product-gallery";
import { QuantityStepper } from "@/components/site/quantity-stepper";
import { btn } from "@/components/site/styles";
import {
  getCatalogueWatchBySlug,
  getCollection,
  getRelatedProducts,
  isProduct,
  type CatalogueWatch,
  type DesignPreview,
  type Product,
} from "@/data/products";
import { useShop } from "@/hooks/use-shop";
import { formatPrice } from "@/lib/format";
import { pageHead, siteName } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/watches/$slug")({
  loader: ({ params }) => {
    const watch = getCatalogueWatchBySlug(params.slug);
    if (!watch) throw notFound();
    const { src, alt, width, height } = watch.images[0];
    return { name: watch.name, tagline: watch.tagline, image: { src, alt, width, height } };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: `Watch not found — ${siteName}` }, { name: "robots", content: "noindex" }],
      };
    }
    return pageHead(
      `/watches/${params.slug}`,
      `${loaderData.name} — ${siteName}`,
      loaderData.tagline,
      loaderData.image,
    );
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow text-bronze-deep">Not in the catalogue</p>
      <h1 className="display mt-5 text-5xl md:text-7xl">We couldn't find that watch.</h1>
      <Link to="/watches" className={`${btn.primary} mt-8`}>
        Browse all watches
      </Link>
    </div>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
      <h1 className="display text-5xl">This watch didn't load.</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        {error instanceof Error ? error.message : "Something went wrong."}
      </p>
      <Link to="/watches" className={`${btn.primary} mt-8`}>
        Browse all watches
      </Link>
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const watch = getCatalogueWatchBySlug(slug);
  if (!watch) return <ProductNotFound />;
  // Keyed so variant, quantity and gallery reset when moving between watches.
  return (
    <WatchLayout key={watch.id} watch={watch}>
      {isProduct(watch) ? <ProductDetails product={watch} /> : <PreviewDetails watch={watch} />}
    </WatchLayout>
  );
}

function WatchLayout({ watch, children }: { watch: CatalogueWatch; children: ReactNode }) {
  const related = getRelatedProducts(watch);
  const collection = getCollection(watch.collection);

  return (
    <>
      <div className="container-site pt-6 md:pt-8">
        <nav aria-label="Breadcrumb">
          <ol className="eyebrow flex flex-wrap items-center gap-2 text-muted-foreground">
            <li>
              <Link to="/watches" className="link-line">
                Watches
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/watches" search={{ collection: collection.id }} className="link-line">
                {collection.name}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {watch.name}
            </li>
          </ol>
        </nav>
      </div>

      <div className="container-site grid gap-10 pb-20 pt-6 md:grid-cols-12 md:gap-8 md:pb-28 md:pt-8">
        <ProductGallery name={watch.name} images={watch.images} />

        {/* Details */}
        <section
          aria-labelledby="product-title"
          className="min-w-0 md:col-span-5 lg:col-span-4 lg:col-start-9"
        >
          {children}
        </section>
      </div>

      <section aria-labelledby="related-heading" className="border-t border-border">
        <div className="container-site py-20 md:py-28">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 id="related-heading" className="display text-4xl md:text-5xl">
              You may also consider
            </h2>
            <Link to="/watches" className="eyebrow link-line shrink-0">
              All watches
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-3">
            {related.map((p, i) => (
              <li key={p.id} className={cn(i === 2 && "hidden lg:block")}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function SaveWatchButton({ watchId }: { watchId: string }) {
  const { isWishlisted, toggleWishlist } = useShop();
  const wished = isWishlisted(watchId);
  return (
    <button
      type="button"
      aria-pressed={wished}
      className={`${btn.outline} w-full`}
      onClick={() => toggleWishlist(watchId)}
    >
      <Heart className={cn("h-4 w-4", wished && "fill-current")} strokeWidth={1.25} />
      {wished ? "Saved to wishlist" : "Add to wishlist"}
    </button>
  );
}

function ProductDetails({ product }: { product: Product }) {
  const { addToBag } = useShop();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const price = product.price + variant.priceDelta;
  const collection = getCollection(product.collection);

  return (
    <>
      <p className="eyebrow text-bronze-deep">
        {collection.name} · Ref. {product.reference}
      </p>
      <h1 id="product-title" className="display mt-4 text-5xl md:text-6xl">
        {product.name}
      </h1>
      <p className="mt-5 text-xl tabular-nums" aria-live="polite">
        {formatPrice(price)}
      </p>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
        {product.tagline}
      </p>

      <fieldset className="mt-9 border-t border-border pt-7">
        <legend className="eyebrow float-left mb-4 w-full">{product.variantLabel}</legend>
        <div className="clear-both grid gap-2">
          {product.variants.map((v) => {
            const selected = v.id === variant.id;
            return (
              <label
                key={v.id}
                className={cn(
                  "flex min-h-12 cursor-pointer items-center justify-between gap-4 border px-4 py-3 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
                  selected ? "border-foreground" : "border-border hover:border-muted-foreground",
                )}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="variant"
                    value={v.id}
                    checked={selected}
                    onChange={() => setVariantId(v.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 w-2 rounded-full border border-foreground",
                      selected && "bg-foreground",
                    )}
                  />
                  {v.label}
                </span>
                {v.priceDelta > 0 ? (
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    + {formatPrice(v.priceDelta)}
                  </span>
                ) : null}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-7 flex items-center gap-5">
        <p className="eyebrow">Quantity</p>
        <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} />
      </div>

      <div className="mt-7 grid gap-3">
        <button
          type="button"
          className={`${btn.primary} h-14 w-full`}
          onClick={() => addToBag(product.id, variant.id, quantity)}
        >
          Add to bag · {formatPrice(price * quantity)}
        </button>
        <SaveWatchButton watchId={product.id} />
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Checkout is simulated. No payment is taken.
      </p>

      <div className="mt-12 border-t border-border pt-8">
        <h2 className="eyebrow">Description</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
          {product.description}
        </p>
      </div>

      <div className="mt-10 border-t border-border pt-8">
        <h2 className="eyebrow">Design specifications</h2>
        <dl className="mt-4 divide-y divide-border text-sm">
          {[
            { label: "Dial", value: product.dialColour },
            { label: "Strap", value: product.strapMaterial },
            { label: "Dimensions", value: product.caseDimensions },
            ...product.specs,
          ].map((s) => (
            <div
              key={s.label}
              className="grid grid-cols-[minmax(5.5rem,0.65fr)_minmax(0,1fr)] gap-3 py-3.5"
            >
              <dt className="text-muted-foreground">{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}

function PreviewDetails({ watch }: { watch: DesignPreview }) {
  const collection = getCollection(watch.collection);
  return (
    <>
      <p className="eyebrow text-bronze-deep">{collection.name} · Design preview</p>
      <h1 id="product-title" className="display mt-4 text-5xl md:text-6xl">
        {watch.name}
      </h1>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
        {watch.tagline}
      </p>
      <div className="mt-8">
        <SaveWatchButton watchId={watch.id} />
      </div>
      <div className="mt-10 border-t border-border pt-8">
        <h2 className="eyebrow">Design details</h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
          {watch.description}
        </p>
        <dl className="mt-5 divide-y divide-border text-sm">
          <div className="flex items-start justify-between gap-4 py-3.5">
            <dt className="text-muted-foreground">Dial</dt>
            <dd className="text-right">{watch.dialColour}</dd>
          </div>
          <div className="flex items-start justify-between gap-4 py-3.5">
            <dt className="text-muted-foreground">Strap</dt>
            <dd className="text-right">{watch.strapMaterial}</dd>
          </div>
        </dl>
      </div>
    </>
  );
}
