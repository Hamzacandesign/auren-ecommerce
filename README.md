# AUREN Watch Atelier

**[View the live storefront](https://auren-ecommerce-gules.vercel.app/)** · [Features](#features) · [Architecture](#architecture) · [Run locally](#run-locally) · [Validation](#testing-and-validation) · [Screenshots](#screenshots)

AUREN Watch Atelier is a responsive e-commerce portfolio project for a fictional luxury watch house. The storefront presents 12 watch designs across the Meridian, Atlas, and Vesper collections, including six configurable models.

**Portfolio scope.** Checkout, contact, and newsletter are simulations. The checkout uses sample details and displays a browser-local order summary.

![AUREN homepage with the Meridian watch campaign and collection links](docs/screenshots/home.webp)

## Objectives and design

The project pairs an editorial watch catalogue with a shopping flow that lets visitors compare models, see how options affect price, and review an order. Warm neutrals, Cormorant Garamond headlines, Manrope interface text, and close-up photography give the three collections a consistent visual identity. Responsive layouts and reduced-motion support carry that design across phone, tablet, and desktop.

## Features

- Homepage watch showcase with timed image crossfades on phones and tablets and manual selection on desktop.
- Shareable catalogue URLs that preserve search, collection filters, and price sorting.
- Product configuration with live price updates, quantity controls, and calculated bag totals.
- Desktop image zoom, a keyboard-accessible lightbox, and touch swipe in product galleries.
- A wishlist and shopping bag saved in the browser, with undo for bag removals and a simulated order confirmation.
- Responsive WebP photography, route-specific metadata, and a sitemap generated from the catalogue.

## Technology stack

| Area                 | Technologies                                                            |
| -------------------- | ----------------------------------------------------------------------- |
| Application          | React 19, TypeScript 5.9, TanStack Start, TanStack Router               |
| Styling and UI       | Tailwind CSS 4, shadcn/ui primitives backed by Radix UI, Lucide, Sonner |
| State and validation | React context, browser storage, Zod                                     |
| Build and hosting    | Vite 8, Nitro, Bun with `bun.lock`, Vercel                              |
| Testing and linting  | Vitest 4, Testing Library, ESLint                                       |

## Architecture

TanStack Start server-renders the file-based routes. The catalogue and product pages share one typed dataset. Pure functions handle catalogue queries, bag pricing, and wishlist updates. The bag and checkout read the same calculated subtotal, and the React shop provider restores saved state from the browser after hydration. The server entry serves `sitemap.xml` and `robots.txt`.

```text
src/
  routes/             Storefront pages and shared route shell
  components/
    site/             Storefront components and interactions
    ui/               shadcn/ui primitives
  data/products.ts    Products, collections, and configurations
  hooks/use-shop.tsx  Shop state and browser storage
  lib/                Shop rules, simulated orders, images, and SEO
  styles.css          Design tokens, typography, and motion
  test/               Storefront tests
public/images/        Optimised storefront photography
docs/screenshots/     Live storefront screenshots
```

## Run locally

Use Node.js 24.x and Bun 1.x.

```sh
git clone https://github.com/Hamzacandesign/auren-ecommerce.git
cd auren-ecommerce
bun install --frozen-lockfile
bun run dev --host 127.0.0.1 --port 8082 --strictPort
```

Open [the local storefront](http://127.0.0.1:8082/).

## Testing and validation

The release checks used Node.js 24.16.0 and Bun 1.5.0 with a frozen lockfile. The Chromium checks ran against the Vercel build output served locally.

| Check                 | Result                                                                                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bun run test`        | 37 tests passed across 4 test files                                                                                                                          |
| `bun run typecheck`   | Passed                                                                                                                                                       |
| `bun run lint`        | 0 errors and 1 React Fast Refresh warning in [the shop provider](src/hooks/use-shop.tsx#L160)                                                                |
| `bun run build`       | Passed for the default build and the Vercel preset                                                                                                           |
| Chromium smoke checks | 7 scenarios passed, covering catalogue controls, all 16 configuration choices, desktop and mobile galleries, bag and wishlist, simulated checkout, and forms |

## Deployment

Import the GitHub repository into Vercel and set `main` as the production branch. Use a Vercel preview to review the catalogue, a product page, and the simulated order flow before releasing.

| Vercel setting            | Value                               |
| ------------------------- | ----------------------------------- |
| Framework preset          | TanStack Start                      |
| Root directory            | Repository root (`.`)               |
| Node.js version           | `24.x`                              |
| Install command           | `bun install --frozen-lockfile`     |
| Build command             | `bun run build`                     |
| Output directory override | Off. Nitro writes `.vercel/output`. |

Set the public build-time variable `VITE_SITE_URL` to the final storefront origin for canonical URLs, absolute sharing images, and crawler links. To enable the optional homepage film, set `VITE_PROMO_VIDEO_URL` and use `VITE_PROMO_CAPTIONS_URL` for WebVTT captions. [TanStack Start on Vercel](https://vercel.com/docs/frameworks/full-stack/tanstack-start)

## AI-assisted development

Hamza Khan directed the visual refinements through reviews of the running storefront. AI assistance supported implementation, debugging, responsive refinements, and documentation. The release review combined repository tests, production builds, and browser checks at phone, tablet, and desktop sizes.

## Screenshots

These views were captured from the live storefront. Select an image to open the full-size capture.

### Catalogue

[![Desktop catalogue with collection filters, search, price sorting, and watch cards](docs/screenshots/catalogue.webp)](docs/screenshots/catalogue.webp)

### Product details

[![Atlas Diver 40 Navy with its image gallery, configuration options, and bag controls](docs/screenshots/product-details.webp)](docs/screenshots/product-details.webp)

### Mobile interface

<a href="docs/screenshots/mobile-gallery.webp"><img src="docs/screenshots/mobile-gallery.webp" width="300" alt="Mobile Vesper 36 Slate page with compact navigation, image thumbnails, and product pricing"></a>

## Credits and licences

The repository records photography sources and derivatives and includes third-party attribution notices. The production build generates `/dependency-licenses.md` for bundled dependencies. [Photography inventory](docs/photography.md) · [Third-party notices](public/third-party-notices.txt)

## Author

**Hamza Khan** · [LinkedIn](https://www.linkedin.com/in/hamzacandesign/)
