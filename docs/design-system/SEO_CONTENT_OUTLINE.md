# SEO and answer-engine content reference

**Authority:** This is a supporting implementation reference. MASTER_PLAN.md is the single active source of truth for brand and website direction. Where this file conflicts with the P1–P9 plan, the master plan wins.

**Current scope:** the canonical SkyCo website and its three current published tools. Metadata and structured data must match what visitors can actually see and what the product registry publishes.

## Global requirements

- Canonical origin: https://skyco.online.
- One clear visible H1 per page and descriptive, unique page titles and descriptions.
- Semantic sections, descriptive link text, crawlable navigation and no hidden keyword blocks.
- Open Graph and Twitter metadata must use the correct page subject and first-party share image.
- No fabricated ratings, reviews, user counts, awards or certifications.
- Structured data must never describe retired or planned tools as live.
- Keep sitemap, robots.txt, route metadata and any machine-readable site content aligned with the actual published registry.
- Use helpful, original product information. Do not create thin landing pages or keyword-stuffed text.

## Structured data

| Page | Supported schema direction |
|---|---|
| Every page | Organization and WebSite |
| Home | ItemList of the three current published tools |
| Each tool | Accurate SoftwareApplication description and BreadcrumbList where appropriate |
| FAQ | FAQPage only when built from the same visible answer text shown to visitors |
| About | AboutPage |
| Support | ContactPage |
| Status, Privacy, Security, Terms and Changelog | WebPage |

Do not add aggregate ratings, reviews, fabricated prices or certification claims. Structured data must represent visible, accurate information; it does not guarantee search rankings or AI citations.

## Home — /

The homepage is a premium product showroom, not merely a directory of links. It should communicate brand, value, product quality, trust, detail and action in the sequence described in P3 of the master plan.

Candidate copy from the supplied audit, not automatically approved final wording:

- **Title:** SkyCo | Free Calendar, Budget & Grocery Tools
- **Meta description:** Explore free everyday tools from SkyCo. Compare seven calendars, create practical grocery lists and plan weekly spending. No account or ads.
- **Brand-led hero H1 option:** Small tools. Clear answers. Better everyday experiences.
- **Descriptive H1 option:** Free tools for everyday dates, shopping and spending.

Choose one coherent visible H1. Use supporting headings and metadata to communicate the product categories; do not create multiple competing H1s to preserve copy variants.

The product showcase should link directly to Chronos, Grocery Packs and Float and use genuine interface previews. Do not describe a planned tool as published.

## Tool pages

| Route | Search intent | Useful supporting content |
|---|---|---|
| /chronos | Convert or compare a date across calendar systems | Supported calendars, calculation limitations, local observance caveat and real examples. |
| /grocery | Start, organise or print a shopping list | Pack contents, household sizing, local checklist behaviour and sharing/printing. |
| /float | Plan available spending after pay and bills | Periods, recurring items, sample mode, guest storage and share-link warning. |

Each product page should answer the task first and explain the tool's actual behaviour. Supporting content should help discovery without pushing the working experience below an unnecessarily long marketing introduction.

## Trust and support pages

FAQ answers should be short, direct and consistent with visible product behaviour. Privacy and Security should explain actual browser storage and server transfers. Terms should match the current published tools. Support must not retain obsolete product FAQs. Status must distinguish a published route from uptime monitoring.

## AI answer readiness

- State plainly what each tool does, who it helps and what it does not do.
- Use named headings and concise answer paragraphs for common questions.
- Ensure the same facts appear in the UI, FAQs and structured data.
- Avoid vague superlatives, invented proof and keyword stuffing.
- Keep machine-readable product listings based on src/lib/projects.ts.
- Explain calculations, limitations and data sources precisely, with dates on genuine product updates.
- Make interactive controls accessible and explain important actions in text as well as visually.

A file such as llms.txt is not a shortcut to rankings or AI citations. Useful content, accurate technical structure and crawlable pages remain the priority.
