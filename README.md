# DocForge

Professional documents. Ready for business. A premium marketplace for business document
templates — pitch decks, financial models, contracts, HR kits, and SOPs — built with Next.js
(App Router), TypeScript, Tailwind, shadcn/ui, Prisma, Auth.js, and Stripe.

This is the MVP scope from the build brief (Section 4), fully working end to end: catalog with
search/filter/sort, product pages, cart, Stripe test-mode checkout, signed/expiring downloads,
auth, and a customer dashboard. Section 10 ("out of scope") items are intentionally not built,
except the blog routes + 2 stub posts, which the brief explicitly asked for.

## Quick start

```bash
npm install
npm run db:seed   # creates dev.db, seeds 12 categories / 24 products / reviews / a demo account
npm run dev
```

Open http://localhost:3000. Sign in with the seeded demo account to see a populated dashboard:

- **Email:** `demo@docforge.test`
- **Password:** `password123`

That account already owns two templates (an order was seeded directly), so
`/dashboard/orders` has real download links without needing to run a Stripe purchase first.

## Testing an actual purchase (Stripe test mode)

1. Create a free Stripe account and grab your **test-mode** keys from
   https://dashboard.stripe.com/test/apikeys.
2. Fill in `.env`: `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
3. Forward webhooks to your local server with the Stripe CLI:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```
   Copy the `whsec_...` it prints into `STRIPE_WEBHOOK_SECRET` in `.env` and restart `npm run dev`.
4. Add something to your cart, sign in, and checkout with Stripe's test card `4242 4242 4242 4242`,
   any future expiry, any CVC.
5. On success you're redirected to `/checkout/success`, which fulfills the order (creates the
   `Order`/`OrderItem`/`Entitlement` rows) either from the webhook or, if the webhook hasn't landed
   yet, from the success page itself as an idempotent fallback — both paths converge on the same
   `fulfillCheckoutSession()` function keyed by Stripe session ID, so nothing double-books.

Without a webhook listener running, checkout still works end-to-end locally — the success-page
fallback covers it. The webhook remains the source of truth for production.

## Scope decisions worth knowing about

A few pragmatic calls were made to keep this a fully-working MVP rather than a half-built
"everything," per the build brief's own priority ("if scope conflicts with quality, cut scope and
say so"):

- **SQLite instead of Postgres for local dev.** The brief specifies Postgres; there's no Postgres
  server in this environment. The Prisma schema uses nothing SQLite-specific — switching
  `datasource.provider` in `prisma/schema.prisma` to `"postgresql"` and pointing `DATABASE_URL` at
  a real instance is the only change needed for production. (Prisma 7 requires an explicit driver
  adapter; swap `@prisma/adapter-better-sqlite3` for `@prisma/adapter-pg` at the same time — see
  `src/lib/prisma.ts` and `prisma/seed.ts`.)
- **Placeholder deliverable files.** Seeded products don't have real `.pptx`/`.xlsx` binaries —
  each product gets a small placeholder text file at `storage/products/<slug>/file.txt`, generated
  by the seed script. The delivery mechanism around it (private storage outside `public/`, signed
  HMAC-expiring download tokens, entitlement-gated access) is the real thing; only the file
  contents are a stand-in.
- **Checkout requires sign-in.** Cart works for guests (localStorage), matching the brief. But
  since delivery is "buyer immediately sees the file in their dashboard," and dashboards require
  an account, checkout itself prompts sign-in first rather than creating an account mid-checkout.
  On sign-in, the guest cart automatically merges into the user's server-side cart
  (`CartProvider` in `src/components/cart/cart-provider.tsx`), so nothing gets lost.
- **No pagination on the catalog.** 24 seeded products all fit on one page. The filtering/sorting
  logic is real (server-side query + in-memory format filter); pagination would be pure scaffolding
  against a catalog this size and was cut.
- **Every page is dynamically rendered.** The header/footer/cart need per-request session and cart
  state, and `auth()` is called in the root layout, so Next.js can't statically prerender pages.
  This is a deliberate personalization-over-static-optimization tradeoff, not an oversight — see
  the Lighthouse note below.

## Stack notes (things that moved since this brief's stack was written)

The installed toolchain is newer than what most guides assume — worth knowing before touching
generated code:

- **Next.js 16** renamed `middleware.ts` → `proxy.ts` (`src/proxy.ts`). Proxy now defaults to the
  Node.js runtime rather than Edge, which is why the Prisma-backed auth check works there directly.
- **Prisma 7** requires an explicit driver adapter even for SQLite (`@prisma/adapter-better-sqlite3`)
  and generates the client to `src/generated/prisma` (gitignored, regenerate with `npx prisma generate`
  — this runs automatically after `npm install` and `prisma migrate`).
- **shadcn/ui now ships on Base UI, not Radix.** Components use a `render={<Component />}` prop for
  polymorphic composition instead of `asChild`. This is why you won't find `@radix-ui/*` packages
  in `package.json`.

## Design system

All tokens from the build brief (Section 3) are implemented in `src/app/globals.css`: the paper/ink
color palette (light + dark), Fraunces for display type, Inter Tight for headings, Inter for body,
IBM Plex Mono for file formats/versions, the 4px spacing scale, the 8/12/16/full radius scale, and
the soft shadow scale. Primary buttons are ink, not accent — the one accent color (`#2B3F9E` /
`#7C8CEF` dark) is reserved for links, focus rings, and small highlights, per the brief's explicit
"what premium actually means" rules in Section 11.

## What's deliberately not built (Section 10)

Full admin dashboard, subscriptions, coupons/tax, wishlist/recently-viewed/recommendations,
i18n/multi-currency, affiliate/careers/press pages, and a real blog CMS are all out of scope per the
brief. The data model (`Role` enum on `User`, versioned products, etc.) is shaped so these slot in
later without a schema rewrite.

## Project structure

```
prisma/schema.prisma       Data model (users, categories, products, versions, orders, entitlements, reviews, cart)
prisma/seed.ts             Seeds 12 categories, 24 products, reviews, and a demo account
src/app/                   Routes (App Router)
src/components/            UI components, grouped by feature (cart/, site-header/, product/, dashboard/, home/)
src/components/ui/         shadcn/ui primitives (customized to the design tokens above)
src/lib/                   Prisma/Stripe/auth clients, server actions, data-fetching helpers
storage/                   Gitignored, seed-generated placeholder deliverables (never served from /public)
```

## Definition-of-done checklist (from the brief)

- [x] Every nav link/button routes to a real page or performs a real action — no dead UI.
- [x] Catalog search filters by title/category/format; category filter + sort (price/newest/popular) work.
- [x] Product page renders every Section 6 block from seeded data (preview, description, features,
      formats, license, version history, reviews with average rating, related products).
- [x] Cart persists (localStorage for guests, DB for signed-in users); quantity and remove work.
- [x] Full Stripe test purchase → order + entitlement created → file appears in dashboard behind a
      working signed, expiring download link.
- [x] Auth: sign up / in / out; `/dashboard/*` routes protected by `src/proxy.ts`.
- [x] Light/dark toggle persists (via `next-themes`, `suppressHydrationWarning`), no flash on load.
- [x] Responsive 360–1440px; primary tap targets ≥44px.
- [x] A11y: skip-to-content link, keyboard-navigable, visible focus rings, labelled inputs, semantic
      landmarks, `prefers-reduced-motion` honored.
- [x] SEO: unique title/description per page, Open Graph tags, JSON-LD `Product` schema on product
      pages, `sitemap.xml`, `robots.txt`.
- [x] Empty, loading, and error states are designed (cart, catalog results, checkout success/pending,
      404) — not left as blank screens.

Lighthouse was treated as a target, not a gate, per the brief — correctness wasn't sacrificed to
chase a number, and the dynamic-rendering tradeoff above is the main thing that would cost points.
