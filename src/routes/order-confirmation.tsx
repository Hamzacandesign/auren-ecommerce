import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { DemoNotice } from "@/components/site/empty-state";
import { ResponsiveImage } from "@/components/site/responsive-image";
import { btn } from "@/components/site/styles";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { loadDemoOrder, type DemoOrder } from "@/lib/orders";

export const Route = createFileRoute("/order-confirmation")({
  head: () => ({
    meta: [
      { title: "Checkout preview complete — AUREN" },
      {
        name: "description",
        content:
          "Review your simulated checkout. No payment was taken and nothing will be shipped.",
      },
      { property: "og:title", content: "Checkout preview complete — AUREN" },
      {
        property: "og:description",
        content: "Review your simulated checkout. No payment was taken.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderConfirmation,
});

function OrderConfirmation() {
  // undefined = not read yet, null = no order in this browser.
  const [order, setOrder] = useState<DemoOrder | null | undefined>(undefined);
  useEffect(() => setOrder(loadDemoOrder()), []);

  if (order === undefined) {
    return (
      <div className="container-site min-h-[60vh] py-24">
        <p role="status" className="text-sm text-muted-foreground">
          Loading your order summary…
        </p>
      </div>
    );
  }

  if (order === null) {
    return (
      <div className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="eyebrow text-bronze-deep">Order summary</p>
        <h1 className="display mt-5 text-5xl md:text-7xl">No checkout preview yet.</h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          Add a watch to your bag and complete the simulated checkout to see your summary.
        </p>
        <Link to="/watches" className={`${btn.primary} mt-8`}>
          Explore watches
        </Link>
      </div>
    );
  }

  const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(
    new Date(order.placedAt),
  );

  return (
    <div className="container-site py-14 md:py-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow text-bronze-deep">Order summary</p>
          <h1 className="display mt-5 text-5xl md:text-7xl">Checkout preview complete.</h1>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-border py-6 text-sm">
            <div>
              <dt className="eyebrow text-muted-foreground">Preview reference</dt>
              <dd className="mt-2 tabular-nums">{order.number.replace(/^AUR-DEMO-/, "AUR-")}</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted-foreground">Date</dt>
              <dd className="mt-2">{date}</dd>
            </div>
          </dl>
          <div className="mt-8">
            <DemoNotice>
              This checkout was simulated. No payment was taken and nothing will be shipped.
            </DemoNotice>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/watches" className={btn.primary}>
              Continue browsing
            </Link>
            <Link to="/" className={btn.outline}>
              Return home
            </Link>
          </div>
        </div>

        <section aria-labelledby="confirmed-items" className="lg:col-span-5 lg:col-start-8">
          <div className="bg-secondary p-4 sm:p-7">
            <h2 id="confirmed-items" className="eyebrow">
              Items in this preview
            </h2>
            <ul className="mt-5 divide-y divide-border">
              {order.items.map((item) => {
                const image = products.find((product) => product.name === item.name)?.images[0];
                return (
                  <li
                    key={`${item.name}-${item.variant}`}
                    className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-3 py-4 sm:grid-cols-[4rem_minmax(0,1fr)_auto]"
                  >
                    {image ? (
                      <ResponsiveImage
                        image={image}
                        alt=""
                        sizes="64px"
                        loading="lazy"
                        className="aspect-[4/5] w-full bg-surface object-cover"
                      />
                    ) : (
                      <div aria-hidden="true" className="aspect-[4/5] bg-surface" />
                    )}
                    <div className="min-w-0">
                      <p className="display text-xl">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.variant} · Qty {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm tabular-nums">{formatPrice(item.lineTotal)}</p>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-baseline justify-between border-t border-border pt-5">
              <p className="eyebrow">Preview total</p>
              <p className="display text-3xl tabular-nums">{formatPrice(order.total)}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
