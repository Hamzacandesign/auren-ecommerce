import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CollectionShowcase } from "@/components/site/collection-showcase";
import { DialSelector } from "@/components/site/dial-selector";
import { Newsletter } from "@/components/site/newsletter";
import { PromoVideo } from "@/components/site/promo-video";
import { ResponsiveImage } from "@/components/site/responsive-image";
import { btn, textLink } from "@/components/site/styles";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { atelierPhoto, watchPhoto } from "@/lib/images";
import { pageHead, siteDescription, siteName } from "@/lib/seo";

const hero = watchPhoto(
  "hero",
  "Meridian 38 Ivory lying on dark stone in a beam of warm light",
  1792,
  1008,
);
const campaign = watchPhoto(
  "campaign",
  "A man leaning on a sailing boat rail at dusk, wearing the Atlas Diver 40 Navy",
  1792,
  1008,
);
const movement = watchPhoto(
  "movement",
  "Close view of a mechanical movement with striped bridges, a gold balance wheel and ruby jewels",
);
const colonnade = atelierPhoto(
  "colonnade-campaign",
  "Two models in dark and cream tailoring beside a balustrade in a sunlit stone colonnade",
  810,
);

export const Route = createFileRoute("/")({
  head: () => pageHead("/", `${siteName} — Mechanical watches, quietly made`, siteDescription),
  component: Index,
});

const craftDetails = [
  {
    title: "Finishing you rarely see",
    body: "Bridges are striped, edges bevelled and screw heads polished, including the surfaces that sit beneath the dial.",
  },
  {
    title: "A balance set by hand",
    body: "Each movement is regulated in several positions before casing, then checked again once the watch is closed.",
  },
  {
    title: "Sapphire on both sides",
    body: "Where a display caseback is offered, the crystal is treated against reflections so the movement reads clearly.",
  },
  {
    title: "Cases cut from solid steel",
    body: "Cases are machined from 316L steel bar, then brushed and polished in alternating surfaces to define each line.",
  },
] as const;

function Index() {
  const chrono = getProductBySlug("atlas-chronograph-41-forest");
  const ivory = getProductBySlug("meridian-38-ivory");

  return (
    <>
      {/* Cinematic opening */}
      <section
        aria-labelledby="hero-heading"
        className="relative -mt-[calc(var(--header-h)_+_1px)] flex h-svh max-h-[60rem] min-h-[38rem] items-end overflow-hidden bg-ink text-ink-foreground"
      >
        <picture className="absolute inset-0 block">
          <source
            media="(max-width: 40rem) and (orientation: portrait)"
            srcSet="/images/hero-portrait-420.webp 420w, /images/hero-portrait.webp 640w"
            sizes="100vw"
          />
          <ResponsiveImage
            image={hero}
            sizes="100vw"
            fetchPriority="high"
            loading="eager"
            className="hero-frame size-full object-cover object-[76%_center] md:object-center"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-ink/40 md:bg-linear-to-r md:from-ink/70 md:via-ink/10 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-ink/55 to-transparent"
        />
        <div className="container-site hero-copy relative pb-10 sm:pb-14 md:pb-24">
          <p className="eyebrow text-bronze">The Meridian collection</p>
          <h1
            id="hero-heading"
            className="display mt-5 max-w-[11ch] text-[clamp(3.2rem,13vw,3.75rem)] sm:text-7xl md:text-8xl lg:text-[8.5rem]"
          >
            Time, <em className="italic">quietly</em> kept.
          </h1>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-muted md:text-base">
            Mechanical watches drawn around proportion rather than ornament.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/watches" className={btn.light}>
              Explore the collection <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
            <Link to="/about" className={btn.ghostLight}>
              The craft
            </Link>
          </div>
        </div>
      </section>

      {/* Timepiece selector */}
      <section aria-labelledby="featured-heading" className="container-site py-16 md:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-border pb-6 md:mb-10">
          <div>
            <p className="eyebrow text-bronze-deep">The collection</p>
            <h2 id="featured-heading" className="display mt-4 text-4xl md:text-5xl">
              Find Your Timepiece
            </h2>
          </div>
          <Link to="/watches" className={`${textLink} shrink-0`}>
            All watches <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
        <DialSelector />
      </section>

      {/* Collection discovery */}
      <section aria-labelledby="collections-heading" className="container-site pb-20 md:pb-28">
        <div className="border-t border-border pt-12 md:pt-16">
          <p className="eyebrow text-bronze-deep">Three collections</p>
          <h2 id="collections-heading" className="display mt-4 max-w-2xl text-4xl md:text-6xl">
            For the desk, the water and the evening.
          </h2>
        </div>
        <CollectionShowcase />
      </section>

      {/* Lifestyle campaign */}
      <section
        aria-labelledby="colonnade-heading"
        className="relative isolate overflow-hidden bg-ink text-ink-foreground lg:flex lg:min-h-[clamp(35rem,52vw,49rem)] lg:items-end 2xl:min-h-[max(49rem,38vw)]"
      >
        <div className="relative aspect-[5/4] sm:aspect-video md:aspect-[2/1] lg:absolute lg:inset-0 lg:aspect-auto">
          <ResponsiveImage
            image={colonnade}
            sizes="(max-width: 39.99rem) 142vw, 100vw"
            loading="lazy"
            className="absolute inset-0 size-full object-cover object-[right_30%] lg:object-[center_30%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-ink via-ink/10 via-19% to-transparent to-45% lg:bg-linear-to-r lg:from-ink/90 lg:via-ink/65 lg:via-34% lg:to-68%"
          />
        </div>
        <div className="container-site relative pt-2 pb-12 sm:pb-14 lg:pt-12 lg:pb-20 xl:pb-24">
          <h2
            id="colonnade-heading"
            className="display text-[clamp(2.75rem,6.4vw,6.75rem)] lg:max-w-[12ch]"
          >
            The finishing detail.
          </h2>
          <Link
            to="/watches"
            className={`${btn.light} mt-5 focus-visible:outline-ink-foreground lg:mt-8`}
          >
            Browse watches <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* Editorial introduction */}
      <section aria-labelledby="intro-heading" className="bg-secondary">
        <div className="container-site grid gap-10 py-20 md:grid-cols-12 md:items-center md:gap-8 md:py-28">
          <div className="md:col-span-6 md:col-start-7 md:row-start-1">
            <p className="eyebrow text-bronze-deep">The house</p>
            <h2 id="intro-heading" className="display mt-5 text-4xl md:text-5xl lg:text-6xl">
              A watch should take less attention than it gives back.
            </h2>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
              AUREN brings together slim cases, legible dials and movements worth a closer look.
              Each design starts with how the watch sits on the wrist and reads at a glance.
            </p>
            <Link to="/about" className={`${textLink} mt-10`}>
              Read about the craft <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
          {ivory?.images[1] ? (
            <div className="reveal md:col-span-5 md:col-start-1 md:row-start-1">
              <ResponsiveImage
                image={ivory.images[1]}
                sizes="(min-width: 90rem) 33rem, (min-width: 48rem) 38vw, 92vw"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <p className="eyebrow mt-4 text-muted-foreground">{ivory.name}</p>
            </div>
          ) : null}
        </div>
      </section>

      {/* Craftsmanship showcase */}
      <section
        aria-labelledby="craft-heading"
        className="bg-ink text-ink-foreground compact-layout:relative compact-layout:isolate"
      >
        <div className="container-site grid gap-12 py-24 md:grid-cols-12 md:gap-10 md:py-36 compact-layout:grid-cols-1 compact-layout:gap-0 compact-layout:py-20 md:compact-layout:py-24">
          <div className="md:col-span-6 lg:col-span-5 compact-layout:col-auto compact-layout:max-w-xl md:compact-layout:w-[70%]">
            <p className="eyebrow text-bronze compact-layout:text-bronze-light">Craftsmanship</p>
            <h2
              id="craft-heading"
              className="display mt-5 text-4xl md:text-6xl compact-layout:text-balance"
            >
              The part you see least is finished most.
            </h2>
            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              className="mt-10 border-t border-ink-foreground/20 compact-layout:border-ink-foreground/30"
            >
              {craftDetails.map((d, i) => (
                <AccordionItem
                  key={d.title}
                  value={`item-${i}`}
                  className="border-ink-foreground/20 compact-layout:border-ink-foreground/30"
                >
                  <AccordionTrigger className="gap-5 py-5 text-left hover:no-underline [&>svg]:text-bronze compact-layout:focus-visible:outline-ink-foreground compact-layout:[&>svg]:text-bronze-light">
                    <span className="flex items-baseline gap-5">
                      <span className="eyebrow text-bronze compact-layout:text-bronze-light">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="display text-2xl">{d.title}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-11 text-sm leading-relaxed text-ink-muted compact-layout:text-ink-foreground/90">
                    {d.body}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Link
              to="/about"
              className={`${btn.ghostLight} mt-10 compact-layout:focus-visible:outline-ink-foreground`}
            >
              Inside the workshop
            </Link>
          </div>
          <div className="reveal md:col-span-6 lg:col-span-6 lg:col-start-7 compact-layout:absolute compact-layout:inset-0 compact-layout:-z-10 compact-layout:animate-none">
            <ResponsiveImage
              image={movement}
              sizes="(min-width: 90rem) 41rem, (min-width: 64rem) and (hover: hover) 45vw, 100vw"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover compact-layout:h-full compact-layout:object-[57%_center] md:compact-layout:object-[center_45%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-linear-to-b from-ink/87 via-ink/76 to-ink/91 md:bg-linear-to-r md:from-ink/94 md:via-ink/86 md:via-69% md:to-ink/30 compact-layout:block"
            />
          </div>
        </div>
      </section>

      {/* Diver campaign */}
      <section
        aria-labelledby="campaign-heading"
        className="relative flex min-h-[34rem] items-end overflow-hidden bg-ink text-ink-foreground md:min-h-[38rem] lg:min-h-[46rem]"
      >
        <ResponsiveImage
          image={campaign}
          sizes="100vw"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ink/75 via-transparent to-transparent"
        />
        <div className="container-site relative flex flex-col gap-6 pb-12 md:flex-row md:items-end md:justify-between md:pb-16">
          <div>
            <p className="eyebrow text-bronze">Atlas Diver 40 Navy</p>
            <h2
              id="campaign-heading"
              className="display mt-4 max-w-xl text-5xl md:text-6xl lg:text-7xl"
            >
              Made for the hours offshore.
            </h2>
          </div>
          <Link
            to="/watches/$slug"
            params={{ slug: "atlas-diver-40-navy" }}
            className={`${btn.light} self-start md:shrink-0 md:self-auto`}
          >
            Discover the Diver
          </Link>
        </div>
      </section>

      <PromoVideo />

      {/* Featured product story */}
      {chrono?.images[1] ? (
        <section aria-labelledby="story-heading" className="container-site py-24 md:py-36">
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5 md:self-end">
              <p className="eyebrow text-bronze-deep">In focus · {chrono.reference}</p>
              <h2 id="story-heading" className="display mt-5 text-5xl lg:text-6xl xl:text-7xl">
                {chrono.name}
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                {chrono.description}
              </p>
              <dl className="mt-10 grid grid-cols-3 divide-x divide-border border-y border-border">
                {[
                  ["Case", "41 mm"],
                  ["Reserve", "48 h"],
                  ["Price", formatPrice(chrono.price)],
                ].map(([label, value]) => (
                  <div key={label} className="px-3 py-5 first:pl-0 md:px-2 lg:px-4">
                    <dt className="eyebrow text-muted-foreground">{label}</dt>
                    <dd className="display mt-2 text-2xl tabular-nums lg:text-3xl">{value}</dd>
                  </div>
                ))}
              </dl>
              <Link
                to="/watches/$slug"
                params={{ slug: chrono.slug }}
                className={`${btn.primary} mt-10`}
              >
                View the Chronograph <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="reveal md:col-span-6 md:col-start-7">
              <ResponsiveImage
                image={chrono.images[1]}
                sizes="(min-width: 90rem) 40rem, (min-width: 48rem) 45vw, 92vw"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </section>
      ) : null}

      <Newsletter />
    </>
  );
}
