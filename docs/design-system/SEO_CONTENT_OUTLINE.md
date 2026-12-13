# SEO and content outline

Recorded 13 December 2026 for the pages that ship on skyco.online. Titles and descriptions below are the ones in the route `head` functions. Each of these routes has one `h1`, from `Hero`, `ProductPage` or `PageShell`. Canonical URLs use `https://skyco.online` and the path, with a trailing slash only on the hub.

Structured data does not include ratings, review counts, user counts or certifications.

| Page | JSON-LD |
| --- | --- |
| Every page | `WebSite`, `Organization` (logo `/icons/icon-512.png`, email `support@skyco.online`, one sub-organization per published tool) |
| Hub | `ItemList` of the five published tools |
| Each tool | `SoftwareApplication` (`isAccessibleForFree`, price `0`) and `BreadcrumbList` |
| FAQ | `FAQPage` built from the same `text` the answers use |
| About | `AboutPage` |
| Support | `ContactPage` |
| Status, Privacy, Security, Terms, Changelog | `WebPage` |

`llms.txt` still says "5 products are live today". That sentence is locked by test. In that file, "live" means a shipped route, not an uptime probe.

## Hub — `/`

- Title: SkyCo | Small web tools for everyday life
- Description: Five free browser tools from SkyCo: CurrenSee, Chronos, My Finance Friend, Grocery Packs and Float. No account.
- H1: Five free tools. One job each. (The count word follows the registry.)
- Intent: open a tool. No account, no ads.
- Internal links: the five tools, popular currency pairs, FAQ, support address.

## CurrenSee — `/currensee`

- Title: CurrenSee | Currency and crypto reference converter | SkyCo
- Description: Convert currencies and crypto with current reference rates and a 30 day chart. Free, no account, and usable directly on SkyCo.
- H1: CurrenSee
- Job: convert one amount at a reference rate.
- How it works: amount and pair in, converted figure out, freshness label on the figure.
- Data: Frankfurter for fiat, CoinGecko for crypto, Nepal Rastra Bank for supported NPR pairs. The typed amount stays in the browser. Favourites, recent pairs and saved snapshots use local storage and are optional.
- Do not claim: a dealable quote, a live trading feed, or that "Published" means the rate provider is up.
- Related: Chronos, Float, plus the pair pages already linked under Popular conversions.

## Chronos — `/chronos`

- Title: Chronos: one date in seven calendars | SkyCo
- Description: Date converter: Gregorian, Nepali (Bikram Sambat), Hijri, Hebrew, Chinese, Persian and Indian Saka. Read one date in seven calendars, free with no account.
- H1: Chronos
- Job: read one civil date in seven systems.
- How it works: pick a date, read the seven lines, copy or compare. A calendar file is created only on request.
- Data: conversion runs in the browser. The selected date is in the URL. Comparison and date of birth stay in page memory. Lunar and regional dates can differ from a local ruling.
- Related: CurrenSee, Grocery Packs.

## My Finance Friend — `/finance-friend`

- Title: My Finance Friend: plain English trade parser | SkyCo
- Description: Type a stock or ETF trade in ordinary words and preview the structured entry directly on SkyCo. Nothing is stored by this demo.
- H1: My Finance Friend
- Job: turn one trade sentence into fields you can check.
- How it works: type or use an example, check every field, copy CSV if you want it elsewhere.
- Data: parser runs locally. Up to five recent previews stay in page memory. They are not sent to SkyCo and are not written to browser storage. No broker connection.
- Related: CurrenSee, Float.

## Grocery Packs — `/grocery`

- Title: Grocery Packs: ready shopping lists | SkyCo
- Description: Open a pack and the week's shopping is already sorted by store section, with quantities for two people or a family of four. Free to browse, no account.
- H1: SkyCo Grocery Packs
- Job: a sample shopping list grouped by store section.
- How it works: choose a pack and a household size, tick items, copy, share or print.
- Data: packs ship with the site. Checked items and household size can stay in this browser, one record per pack. Blocked storage still leaves the list usable for the visit. Nothing is uploaded.
- Related: Float, Chronos.
- Wording: shopping list and household size. Not a meal plan.

## Float — `/float`

- Title: Float | What you can spend this week after bills and BNPL
- Description: Add your pay, bills and Afterpay or BNPL instalments and Float shows what is left to spend this week, fortnight or month in AUD. Free, no account.
- H1: Float
- Job: what is left to spend in the chosen window.
- How it works: replace the sample figures, read the amount left, keep numbers only by choosing guest mode.
- Data: calculated in the browser. Guest storage is local and not application-level encrypted. A share link is Base64 URL-safe text, created only after confirmation. No bank or BNPL login.
- Related: CurrenSee, Grocery Packs, and the existing Float planning pages.

## About — `/about`

- Title: About SkyCo | A studio for small, useful web tools
- Description: SkyCo is a founder-led software studio. How the products are built, what one job per product means, and why you can trust the numbers.
- H1: A studio for small, useful tools
- Voice: one person, five free tools, no sign-in, no invented reviews.
- Contact: `support@skyco.online`.

## FAQ — `/faq`

- Title: Frequently Asked Questions | SkyCo
- Description: Answers about SkyCo accounts, pricing, data storage, accuracy of rates and calendar dates, and how the products relate to each other.
- H1: Frequently asked questions
- `FAQPage` questions match the visible list, including accounts, storage, rates, calendars, published routes, and the theme control.
- Contact: `support@skyco.online`.

## Support — `/support`

- Title: SkyCo support: report a problem or ask a question
- Description: Get help with a SkyCo product, report a bug, request a feature or ask a privacy question. One inbox, answered by the person who built it.
- H1: Get in touch
- The address is the first action on the page. The form opens the visitor's mail app. SkyCo receives the message only if they press Send there.
- Status is described as a route list plus one manual USD to EUR check.

## Status — `/status`

- Title: SkyCo product status: published and planned tools
- Description: See which SkyCo tools have a published route and which are planned. Published status is not continuous uptime monitoring.
- H1: Product status
- Published is a route. Planned is no route. The rate button checks USD to EUR once, on request.
- Contact: `support@skyco.online`.

## Privacy — `/privacy`

- Title: Privacy policy for SkyCo web tools
- Description: What SkyCo stores, what it does not, and how each product handles your data. Written in plain English.
- H1: Privacy Policy
- Covers the five tools, the support draft, the Float waitlist, and `skyco.theme` (`system`, `light`, `dark`).
- Updated 13 December 2026.

## Security — `/security`

- Title: Security and Data Handling | SkyCo
- Description: How SkyCo handles data: what stays on your device, what is stored, how third-party APIs are used, and how to report a vulnerability.
- H1: Security and data handling
- Names the same theme key, the absence of a 24/7 rota, and `support@skyco.online` for vulnerability reports.
- Updated 13 December 2026.

## Terms — `/terms`

- Title: Terms of use for SkyCo web tools
- Description is the existing plain-English terms summary in the route head.
- H1 comes from `PageShell`.
- Grocery wording stays a shopping list. Share links stay encoded, not encrypted.

## Changelog — `/changelog`

- Title: What's new at SkyCo: changelog and updates
- Description: Releases, improvements and fixes across SkyCo. Only changes that actually shipped, with the date they went out.
- H1 comes from `PageShell`.
- 13 December 2026 records the theme control and the trust-copy pass.

## Performance notes

- The hub mark uses `srcSet` and explicit width and height. The footer mark is lazy-loaded. No new hero image was added.
- Rate, calendar, parser and list code paths are unchanged.
- Theme application is a short inline script in `head`, not a second framework.
- Storage and network failures already surface as labelled empty, stale, error or unavailable states. The theme control adds one sentence when the preference cannot be saved.
