# AUREN Watch Atelier

AUREN Watch Atelier is an AI-assisted e-commerce portfolio concept for a fictional luxury watch house. The storefront brings together twelve designs across the Meridian, Atlas, and Vesper collections, including six configurable watches.

![AUREN homepage with the Meridian watch hero and collection links](docs/screenshots/home.webp)

## Features

- Editorial homepage with full-width campaigns, a craftsmanship showcase, and a timepiece selector. The mobile and tablet showcase crossfades between watches every 2.5 seconds. Desktop visitors can select a watch directly.
- Catalogue search, collection filters, and price sorting, with shareable URLs.
- Product galleries with desktop hover zoom, keyboard-accessible lightboxes, and touch swipe. Applicable configuration choices update the price before a watch is added to the bag.
- Persistent wishlist and bag, quantity controls, undo for removals, and simulated checkout with an order summary. Contact and newsletter submissions are also simulations.
- Responsive WebP photography, reduced-motion support, route-specific metadata, and a sitemap generated from the catalogue.

## Screenshots

| Desktop catalogue                                                                                                   | Mobile product gallery                                                                                           |
| ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/catalogue.webp" width="720" alt="AUREN catalogue with filters, search, and watch cards"> | <img src="docs/screenshots/mobile-gallery.webp" width="275" alt="AUREN watch image open in the mobile lightbox"> |

## Technology stack

| Layer                    | Technologies                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------- |
| Application              | React 19, TypeScript, TanStack Start and TanStack Router with server rendering and file-based routing |
| Styling and interactions | Tailwind CSS 4, shadcn/ui primitives powered by Radix UI, Lucide icons, and Sonner notifications      |
| Storefront state         | React state, browser storage, and Zod validation                                                      |
| Build and hosting        | Vite 8, Nitro, and Bun with `bun.lock`                                                                |
| Testing                  | Vitest and Testing Library                                                                            |

## Local development

Use Node.js 24.x and Bun 1.x.

```sh
cd auren-ecommerce
bun install --frozen-lockfile
bun run dev --host 127.0.0.1 --port 8082 --strictPort
```

Open the storefront at [localhost:8082](http://localhost:8082/).

```sh
bun run test
bun run typecheck
bun run lint
bun run build
```

## AI-assisted development workflow

The project evolved through AI-assisted implementation and human-guided design reviews. The workflow included iterating on responsive layouts, refining catalogue and shopping interactions, and reviewing the results in local browser previews. Watch specifications and configuration options live in `src/data/products.ts` as the source for catalogue content.

Before a release, review the rendered pages at phone, tablet, and desktop sizes and check the shopping flow, galleries, and navigation. Use the automated tests, TypeScript checks, and production build to verify the changes.

## Configuration

| Variable                  | Purpose                                                                                                                                                                                              |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`           | Public origin, for example `https://auren.example`. Set it before a public build to enable canonical URLs, absolute Open Graph images, and the published origin in `/sitemap.xml` and `/robots.txt`. |
| `VITE_PROMO_VIDEO_URL`    | Optional same-origin path or direct HTTPS URL for the homepage film. The section appears when a video is configured.                                                                                 |
| `VITE_PROMO_CAPTIONS_URL` | Optional English WebVTT captions. Use the same origin or a caption host that allows cross-origin requests.                                                                                           |

These are public build-time values. Use `.env.local` for local settings and set the variables for each Vercel environment as needed. The site runs locally without configuration.

## Vercel deployment

After release approval, publish the reviewed `main` branch to the GitHub repository for `auren-ecommerce`. Import that repository into Vercel, use the repository root, and confirm the production branch before the first deployment. A development branch can use a Preview Deployment. [Git deployments](https://vercel.com/docs/git)

| Setting                   | Value                                                                        |
| ------------------------- | ---------------------------------------------------------------------------- |
| Framework preset          | TanStack Start                                                               |
| Root directory            | Repository root (`.`).                                                       |
| Node.js version           | `24.x`.                                                                      |
| Install command           | `bun install --frozen-lockfile`.                                             |
| Build command             | `bun run build`.                                                             |
| Output Directory override | Off. Nitro writes `.vercel/output`.                                          |
| Production environment    | Set `VITE_SITE_URL` to the final public origin. Film variables are optional. |

Nitro selects the Vercel preset in the Vercel build environment. The Hobby plan is for personal, non-commercial use, which matches this portfolio project. [TanStack Start on Vercel](https://vercel.com/docs/frameworks/full-stack/tanstack-start) · [Vercel terms](https://vercel.com/legal/terms#4-hobby-plan)

Reproduce the Vercel build locally in PowerShell.

```powershell
$env:VERCEL = "1"
$env:VERCEL_ENV = "preview"
bun run build
Remove-Item Env:VERCEL, Env:VERCEL_ENV
```

The website's sharing artwork is also ready for the repository's Social preview setting. [AUREN sharing image](public/images/auren-watch-atelier-social.jpg) · [GitHub social previews](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview)

## Project layout

| Path                     | Purpose                                                     |
| ------------------------ | ----------------------------------------------------------- |
| `src/routes/`            | File-based storefront routes and shared page shell          |
| `src/data/products.ts`   | Watches, configurations, collections, and catalogue imagery |
| `src/lib/shop.ts`        | Catalogue, wishlist, and shopping bag rules                 |
| `src/hooks/use-shop.tsx` | React state and browser storage                             |
| `src/components/site/`   | Shared storefront components and interactions               |
| `src/styles.css`         | AUREN design tokens, typography, and animation utilities    |

## Credits and licences

The photography inventory records the supplied originals, storefront placements, and derivatives. [Photography inventory](docs/photography.md)

The project uses Cormorant Garamond, Manrope, and shadcn/ui primitives. The source notices cover third-party credits, and production builds generate `/dependency-licenses.md` for bundled dependencies. [Third-party notices](public/third-party-notices.txt)
