# SEO and answer-engine content outline

**Current scope:** the canonical SkyCo website and its three published tools. Metadata and structured data must match what visitors can actually see.

## Global requirements

- Canonical origin: `https://skyco.online`.
- One clear H1 per page and descriptive, unique page titles and descriptions.
- Semantic sections, descriptive link text, crawlable navigation and no hidden keyword blocks.
- Open Graph and Twitter metadata must use the correct page subject and first-party share image.
- No fabricated ratings, reviews, user counts, awards or certifications.
- Structured data must never describe retired or planned tools as live.
- Keep `sitemap.xml`, `robots.txt`, route metadata and `llms.txt` aligned.

## Structured data

| Page                                           | Supported schema                                            |
| ---------------------------------------------- | ----------------------------------------------------------- |
| Every page                                     | `WebSite` and `Organization`                                |
| Home                                           | `ItemList` of Chronos, Grocery Packs and Float              |
| Each tool                                      | `SoftwareApplication` and `BreadcrumbList`                  |
| FAQ                                            | `FAQPage` built from the same answer text shown to visitors |
| About                                          | `AboutPage`                                                 |
| Support                                        | `ContactPage`                                               |
| Status, Privacy, Security, Terms and Changelog | `WebPage`                                                   |

Do not add `aggregateRating`, `review`, fabricated prices or certification claims.

## Home — `/`

- Title: SkyCo | Everyday tools, all in one place
- Focus: three simple tools for dates, shopping lists and spending plans.
- Primary action: open one of the three tools.
- H1: “What do you need to get done?”
- FAQ: cost, account requirement, data storage, mobile design and published status.
- Schema: `ItemList` and `FAQPage`.

## Tool pages

| Route      | Search intent                            | Content below the working tool                                                      |
| ---------- | ---------------------------------------- | ----------------------------------------------------------------------------------- |
| `/chronos` | Convert a date across calendar systems   | Supported calendars, calculation limitations, local observance caveat and examples. |
| `/grocery` | Start or print a ready shopping list     | Pack contents, household sizing, local checklist behaviour and sharing/printing.    |
| `/float`   | Plan spendable money after pay and bills | Periods, recurring items, sample mode, guest storage and share-link warning.        |

Tool content should answer the task first. Explanatory copy supports discovery without pushing the interactive experience below a long marketing hero.

## Trust and support pages

FAQ answers should be short, direct and consistent with visible product behaviour. Privacy and Security should explain actual browser storage and server transfers. Terms should match the three current tools. Status should distinguish a published route from uptime monitoring.

## AI answer readiness

- State plainly what each tool does, who it helps and what it does not do.
- Use named headings and concise answer paragraphs for common questions.
- Ensure the same facts appear in the UI, FAQs, `llms.txt` and structured data.
- Avoid vague superlatives, invented proof and keyword stuffing.
- Keep the machine-readable product directory based on `src/lib/projects.ts`.
