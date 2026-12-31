import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ResponsiveImage } from "@/components/site/responsive-image";
import { btn } from "@/components/site/styles";
import { collections, getProductBySlug, type CollectionId } from "@/data/products";

const featuredWatches = {
  meridian: "meridian-38-onyx",
  atlas: "atlas-diver-40-navy",
  vesper: "vesper-36-slate",
} satisfies Record<CollectionId, string>;

export function CollectionShowcase() {
  return (
    <ul className="mt-10 grid auto-rows-fr gap-10 md:mt-12 md:grid-cols-3 md:gap-6">
      {collections.map((collection) => {
        const watch = getProductBySlug(featuredWatches[collection.id]);
        if (!watch) return null;

        const image = watch.images[1] ?? watch.images[0];

        return (
          <li key={collection.id} className="group flex min-w-0 flex-col">
            <div className="aspect-[4/5] shrink-0 overflow-hidden bg-surface">
              <ResponsiveImage
                image={image}
                sizes="(min-width: 90rem) 27rem, (min-width: 48rem) 30vw, 92vw"
                loading="lazy"
                className="size-full object-cover motion-safe:transition-transform motion-safe:duration-[1200ms] motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-5 flex flex-col gap-1 border-b border-border pb-4 lg:flex-row lg:items-baseline lg:justify-between lg:gap-4">
              <h3 className="display text-3xl md:text-4xl">{collection.name}</h3>
              <p className="eyebrow text-muted-foreground">{collection.descriptor}</p>
            </div>
            <p className="mt-4 max-w-[36ch] flex-1 text-sm leading-relaxed text-balance text-muted-foreground">
              {collection.blurb}
            </p>
            <Link
              to="/watches/$slug"
              params={{ slug: watch.slug }}
              className={`${btn.outline} mt-6 self-start`}
            >
              View watch <span className="sr-only">— {watch.name}</span>
              <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
