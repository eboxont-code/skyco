# SkyCo

**Small tools for everyday life.** SkyCo is a mobile-first home for three focused browser tools:

- **Chronos** — read one date across seven calendar systems.
- **Grocery Packs** — start with a ready-to-use shopping list, grouped by store section.
- **Float** — see what remains after pay, bills and instalments.

The canonical web experience is [skyco.online](https://skyco.online). It is designed for touch screens first, with persistent bottom navigation on phones and a wider layout for tablets and desktop browsers. No account is required to use the three published tools.

## Project structure

- `src/routes/` — TanStack Start routes.
- `src/components/` — shared app shell, navigation and product UI.
- `src/lib/projects.ts` — single source of truth for published and planned tools.
- `src/lib/__fixtures__/` — deterministic calculation fixtures.
- `apps/skyco_app/` — early Flutter source scaffold for a separate Android client. It is not a release-ready Android application.
- `docs/design-system/` — interface, accessibility and content standards.
- `docs/parity-matrix.md` — website behaviour and future Android acceptance criteria.

## Local development

Canonical package manager: **Bun 1.3.14**. Use the committed `bun.lock` and do not add another package-manager lockfile.

```sh
bun install --frozen-lockfile
bun run dev
```

Available verification:

```sh
bun run lint
bun run test
bun run build
```

GitHub Actions runs the website checks on pull requests and pushes to `main`. Report the result of each gate accurately; a source-only Flutter scaffold is not evidence of an Android build.

## Product and data boundaries

Chronos performs calculations in the browser. Grocery Packs may store checklist and household-size preferences in this browser. Float keeps entries in page memory until a visitor explicitly chooses guest mode; guest records remain in that browser. Float share links include URL-safe Base64 data after explicit confirmation. **Base64 is not encryption.** The optional Float waitlist is separate from the planner.

SkyCo does not connect to a bank or broker, execute transactions, or accept financial-institution credentials. See [Privacy](https://skyco.online/privacy), [Security](https://skyco.online/security), [Terms](https://skyco.online/terms) and [Status](https://skyco.online/status) for full limitations.

## Project docs

- [Master plan](MASTER_PLAN.md)
- [Working roadmap](roadmap.md)
- [Design system](docs/design-system/SPEC.md)
- [SEO and answer-engine content outline](docs/design-system/SEO_CONTENT_OUTLINE.md)
- [Testing matrix](docs/design-system/TESTING_MATRIX.md)
- [Flutter source architecture](docs/flutter/source-architecture.md)
- [Flutter testing conventions](docs/flutter/testing.md)
- [Repository instructions](AGENTS.md)
