# SkyCo

**Thoughtful software. Built for everyday life.**

SkyCo is an independent software studio building focused digital tools for everyday life. Its brand direction is a premium, product-led experience with a distinctive identity, clear product presentation and a consistent design language. “As Above, So Below” remains part of the SkyCo identity.

The current published product lineup is:

- **Chronos** — read and compare dates across seven calendar systems.
- **Grocery Packs** — create and use practical, structured shopping lists.
- **Float** — understand available spending after income, bills and instalments.

The canonical web experience is https://skyco.online. The experience should be designed for phone usability first, then carefully composed for tablets and desktop. Product presentation must demonstrate genuine interfaces and preserve existing product functionality.

## Project structure

- src/routes/ — TanStack Start routes.
- src/components/ — shared app shell, navigation and product UI.
- src/lib/projects.ts — single source of truth for published and planned tools.
- src/lib/brand.ts — canonical SkyCo positioning and public brand language.
- src/lib/__fixtures__/ — deterministic calculation fixtures.
- apps/skyco_app/ — early Flutter source scaffold for a separate Android client. It is not a release-ready Android application.
- docs/brand-identity.md — P1 brand foundation, messaging hierarchy and voice.
- docs/design-system/ — supporting interface, accessibility, SEO and testing references.
- docs/parity-matrix.md — website behaviour and future Android acceptance criteria.

## Local development

Canonical package manager: **Bun 1.3.14**. Use the committed bun.lock and do not add another package-manager lockfile.

Available commands:

    bun install --frozen-lockfile
    bun run dev
    bun run lint
    bun run test
    bun run build

GitHub Actions runs the website checks on pull requests and pushes to main. Report the result of each gate accurately; a source-only Flutter scaffold is not evidence of an Android build.

## Product and data boundaries

Chronos performs calculations in the browser. Grocery Packs may store checklist and household-size preferences in this browser. Float keeps entries in page memory until a visitor explicitly chooses guest mode; guest records remain in that browser. Float share links include URL-safe Base64 data after explicit confirmation. **Base64 is not encryption.** The optional Float waitlist is separate from the planner.

SkyCo does not connect to a bank or broker, execute transactions, or accept financial-institution credentials. Keep statements about free access, advertising, accounts, privacy and storage aligned with the actual implementation. See the Privacy, Security, Terms and Status pages for full limitations.

## Project documentation

- [Final master plan — the single active P1–P9 source of truth](MASTER_PLAN.md)
- [P1 brand identity](docs/brand-identity.md)
- [Design system reference](docs/design-system/SPEC.md)
- [SEO and answer-engine content reference](docs/design-system/SEO_CONTENT_OUTLINE.md)
- [Testing matrix](docs/design-system/TESTING_MATRIX.md)
- [Flutter source architecture](docs/flutter/source-architecture.md)
- [Flutter testing conventions](docs/flutter/testing.md)
- [Repository instructions](AGENTS.md)

The master plan controls brand and website direction. Supporting documents provide implementation detail only where consistent with it. Do not create duplicate roadmaps, TODO plans or competing strategy documents.
