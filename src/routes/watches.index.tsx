import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";

import { EmptyState, PageIntro } from "@/components/site/empty-state";
import { ProductCard } from "@/components/site/product-card";
import { btn } from "@/components/site/styles";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { catalogue, collections } from "@/data/products";
import { pageHead, siteName } from "@/lib/seo";
import {
  parseCatalogueSearch,
  queryProducts,
  type CatalogueQuery,
  type SortOption,
} from "@/lib/shop";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/watches/")({
  validateSearch: parseCatalogueSearch,
  head: () =>
    pageHead(
      "/watches",
      `Watches — ${siteName}`,
      "Browse AUREN's mechanical watch designs. Compare dial colours, case dimensions and strap options across the collections.",
    ),
  component: Catalogue,
});

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

function Catalogue() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [term, setTerm] = useState(search.q ?? "");
  useEffect(() => setTerm(search.q ?? ""), [search.q]);

  const collection = collections.find((c) => c.id === search.collection)?.id;
  const sort = sortOptions.find((o) => o.value === search.sort)?.value ?? "featured";
  const results = queryProducts(catalogue, { q: term, collection, sort });
  const filtered = Boolean(term.trim()) || Boolean(collection) || sort !== "featured";

  const update = (patch: CatalogueQuery) =>
    void navigate({
      to: ".",
      search: (prev) => ({ ...prev, ...patch }),
      replace: true,
      resetScroll: false,
    });

  const clear = () => {
    setTerm("");
    void navigate({ to: ".", search: {}, replace: true, resetScroll: false });
  };

  const chip = (active: boolean) =>
    cn(
      "eyebrow inline-flex h-11 shrink-0 cursor-pointer items-center border px-5 transition-colors duration-300",
      active
        ? "border-foreground bg-foreground text-background"
        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
    );

  return (
    <>
      <PageIntro eyebrow="Catalogue" title="Watches">
        <p>
          {collection
            ? collections.find((c) => c.id === collection)?.blurb
            : `${catalogue.length} watch designs across the Meridian, Atlas and Vesper collections.`}
        </p>
      </PageIntro>

      <div className="container-site pb-24 md:pb-36">
        <div className="flex flex-col gap-4 border-y border-border py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter by collection"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:px-1"
          >
            <button
              type="button"
              aria-pressed={!collection}
              className={chip(!collection)}
              onClick={() => update({ collection: undefined })}
            >
              All
            </button>
            {collections.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={collection === c.id}
                className={chip(collection === c.id)}
                onClick={() => update({ collection: c.id })}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="grid min-w-0 gap-3 min-[26rem]:grid-cols-[minmax(0,1fr)_auto] sm:flex sm:items-center">
            <div className="relative sm:w-64">
              <label htmlFor="catalogue-search" className="sr-only">
                Search watches
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                strokeWidth={1.25}
              />
              <Input
                id="catalogue-search"
                type="search"
                value={term}
                maxLength={120}
                placeholder="Search by name, dial, strap"
                onChange={(e) => {
                  setTerm(e.target.value);
                  update({ q: e.target.value || undefined });
                }}
                className="h-11 rounded-none border-border bg-transparent pl-10 pr-3 text-base shadow-none focus-visible:border-foreground focus-visible:ring-0 md:text-sm [&::-webkit-search-cancel-button]:hidden"
              />
            </div>
            <Select
              value={sort}
              onValueChange={(value) => update({ sort: value === "featured" ? undefined : value })}
            >
              <SelectTrigger
                aria-label="Sort watches"
                className="h-11 w-full rounded-none border-border bg-transparent shadow-none focus-visible:border-foreground focus:ring-0 min-[26rem]:w-[11.5rem]"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                {sortOptions.map((o) => (
                  <SelectItem key={o.value} value={o.value} className="rounded-none">
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex h-14 items-center justify-between">
          <p className="text-sm text-muted-foreground" role="status">
            {results.length} {results.length === 1 ? "watch" : "watches"}
          </p>
          {filtered ? (
            <button
              type="button"
              onClick={clear}
              className="eyebrow link-line inline-flex min-h-11 cursor-pointer items-center gap-2"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} /> Clear filters
            </button>
          ) : null}
        </div>

        {results.length === 0 ? (
          <EmptyState
            title="No watches match."
            body="Try a different search term or clear the filters to see the full collection."
            action={
              <button type="button" onClick={clear} className={btn.primary}>
                Show all watches
              </button>
            }
          />
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 md:gap-y-16 lg:grid-cols-3">
            {results.map((p, i) => (
              <li key={p.id}>
                <ProductCard product={p} heading="h2" eager={i < 2} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
