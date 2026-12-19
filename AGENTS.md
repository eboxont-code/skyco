# SkyCo repository instructions

## Product and design direction

SkyCo is a mobile-first home for three published browser tools:

- Chronos at `/chronos`: seven calendar systems.
- Grocery Packs at `/grocery`: ready-to-use shopping lists.
- Float at `/float`: spendable planning after pay, bills and instalments.

The phone experience is the design baseline. Use an app-like shell with persistent bottom navigation, safe-area spacing and touch-sized controls. Progressively enhance the same product for tablets and desktop with wider navigation and balanced content widths. Do not scale a desktop marketing page down to a phone.

The homepage is a launch dashboard. Keep primary tool actions visible early. Keep explanatory/SEO content useful, visible and subordinate to the task.

## Architecture

- Keep the existing Vite/TanStack Start, React, TypeScript and Tailwind stack.
- `src/lib/projects.ts` is the single source of truth for published and planned tools.
- Keep navigation, sitemap, manifest shortcuts, `llms.txt`, metadata and structured data aligned with that registry.
- Keep each tool's domain logic and private state within its feature.
- `apps/skyco_app/` is an early Flutter source scaffold only. Do not describe it as compiled or released unless a real Android build and tests have passed.
- Do not create an API for browser-local tool functionality without a documented product need.

## Product and privacy invariants

- No compulsory account, ads, bank/broker integration, transaction execution or financial-institution credentials.
- Chronos performs calendar calculations in the browser.
- Grocery list state must remain usable if browser storage is blocked.
- Float stores entered records only after explicit guest-mode consent. Share links include readable URL-safe Base64 data; Base64 is not encryption.
- Keep Privacy, Security and Terms accurate to the implementation.
- Do not claim continuous uptime monitoring unless an actual monitor exists.

## Engineering standards

- Prefer small, typed changes and reuse existing components.
- Keep semantic headings, landmarks, accessible labels and visible focus states.
- Use at least 44px touch targets for primary interactive controls.
- Respect reduced-motion and system text scaling; do not disable browser zoom.
- Test mobile, tablet and desktop breakpoints and safe-area insets.
- Keep tests deterministic. Do not depend on live third-party APIs.
- Do not fabricate reviews, ratings, usage statistics, certifications or performance claims.

## Verification

Canonical package manager: Bun 1.3.14 with the committed `bun.lock`.

Run before merging:

```sh
bun install --frozen-lockfile
bun run lint
bun run test
bun run build
```

Report each result accurately. Never weaken or remove a failing quality gate merely to get a green check.

## Git and release discipline

- Work on a focused branch and open a pull request for review.
- Do not force-push, rewrite published history or merge to production without explicit authorisation.
- Review the generated route tree, sitemap and internal links whenever a route is removed.
- Keep obsolete modules, assets and route declarations out of the current source tree.
