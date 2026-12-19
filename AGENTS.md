# SkyCo repository instructions

## Plan authority

- MASTER_PLAN.md is the only active master plan and source of truth for SkyCo's brand, website experience and P1–P9 delivery direction.
- Follow its priorities and acceptance requirements. Older roadmaps and brand-expansion planning documents are obsolete and must not be recreated.
- Design-system, SEO, testing, architecture and product documents are supporting references. They are subordinate to the master plan and must be reviewed or updated when they conflict with it.
- Do not introduce new product divisions, products or commercial commitments through implementation assumptions. Obtain explicit approval for scope changes that require it.

## Brand and experience direction

SkyCo is presented as a premium independent software studio with a product-led website showroom. The lead positioning direction is “Thoughtful software. Built for everyday life.” The existing “As Above, So Below” tagline remains part of the identity.

The current published browser tools are:

- Chronos at /chronos: read and compare dates across seven calendar systems.
- Grocery Packs at /grocery: practical, structured shopping lists.
- Float at /float: available-spending planning after pay, bills and instalments.

Use the actual registry and working routes to determine published status. Do not describe planned or retired tools as live.

The homepage should tell a deliberate brand and product story: brand, value, product quality, trust, detail and action. It is a premium product showroom, not merely a link directory or a long marketing page. Product previews must represent genuine interfaces and functionality.

Design for phone usability first, then progressively enhance tablet and desktop with intentionally balanced layouts. Do not simply stretch a narrow phone column or scale a desktop marketing page down to a phone. Keep product pages visually related while preserving each tool's distinct job and interaction needs.

## Architecture

- Keep the existing Vite/TanStack Start, React, TypeScript and Tailwind stack.
- src/lib/projects.ts is the single source of truth for published and planned tools.
- Keep navigation, sitemap, manifest shortcuts, llms.txt, metadata and structured data aligned with that registry.
- Keep each tool's domain logic and private state within its feature.
- apps/skyco_app/ is an early Flutter source scaffold only. Do not describe it as compiled or released unless a real Android build and tests have passed.
- Do not create an API for browser-local tool functionality without a documented product need.

## Product and privacy invariants

- No compulsory account, advertising trackers, bank/broker integration, transaction execution or financial-institution credentials.
- Chronos performs calendar calculations in the browser.
- Grocery list state must remain usable if browser storage is blocked.
- Float stores entered records only after explicit guest-mode consent. Share links include readable URL-safe Base64 data; Base64 is not encryption.
- Keep Privacy, Security and Terms accurate to the implementation.
- Do not claim continuous uptime monitoring unless an actual monitor exists.
- Do not fabricate reviews, ratings, usage statistics, certifications, performance claims or product capabilities.
- Preserve existing product functionality during presentation and design work unless a separate change is explicitly approved.

## Engineering and accessibility standards

- Prefer small, typed changes and reuse appropriate components.
- Keep semantic headings, landmarks, accessible labels and visible focus states.
- Use at least 44px touch targets for primary interactive controls.
- Respect reduced motion and system text scaling; do not disable browser zoom.
- Test phone, tablet and desktop breakpoints and safe-area insets.
- Keep tests deterministic. Do not depend on live third-party APIs.
- Keep design effects purposeful; do not sacrifice performance for decoration.

## Verification

Canonical package manager: Bun 1.3.14 with the committed bun.lock.

Run before merging:

    bun install --frozen-lockfile
    bun run lint
    bun run test
    bun run build

Report each result accurately. Never weaken or remove a failing quality gate merely to get a green check. Do not claim device, accessibility, SEO, performance or deployment verification without recorded evidence.

## Git and release discipline

- Work on a focused branch and open a pull request for review.
- Do not force-push, rewrite published history or merge to production without explicit authorisation.
- Review the generated route tree, sitemap, internal links and public references whenever a route or published product changes.
- Keep obsolete planning files, task lists and competing roadmaps out of the active repository.
