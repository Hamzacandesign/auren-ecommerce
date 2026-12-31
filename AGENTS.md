## Project rules (AUREN)

- Product and collection content lives only in `src/data/products.ts`; pages read from it. Why: one source of truth for catalogue, bag and tests.
- Bag, wishlist and catalogue logic stays pure in `src/lib/shop.ts` with tests in `src/test/`; React state and localStorage live in `src/hooks/use-shop.tsx`. Why: testable rules, storage read after hydration.
- Frontend-only: no database, auth, payment or paid API without the owner's approval. Checkout and forms are simulations and must stay labelled as such.
- Colours, fonts and custom utilities are tokens in `src/styles.css`; components use them (and the class strings in `src/components/site/styles.ts`) instead of raw colour utilities.
- Shared site components go in `src/components/site/`; `src/components/ui/` holds shadcn primitives.
