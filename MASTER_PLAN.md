# SkyCo master plan

**Direction:** a mobile-first app experience on the canonical website, progressively enhanced for tablets and desktop.

## Product scope

| Tool          | Route      | One job                                            |
| ------------- | ---------- | -------------------------------------------------- |
| Chronos       | `/chronos` | Read one date in seven calendar systems.           |
| Grocery Packs | `/grocery` | Start with a practical shopping list.              |
| Float         | `/float`   | See what remains after pay, bills and instalments. |

Budget & Expenses and Daily Notes remain ideas only. They have no published routes.

## Experience principles

1. **Phone first.** Design the first useful screen for a narrow touch display. Use readable type, comfortable spacing, one-handed reach and at least 44px touch targets.
2. **App-like navigation.** Keep a persistent four-tab bar on phones: Home, Chronos, Grocery and Float. Respect safe areas and reserve layout space so content is never hidden behind the bar.
3. **Progressive enhancement.** At tablet and desktop widths, replace the bottom bar with expanded navigation and use available width intentionally. Do not merely stretch a phone column.
4. **One job per tool.** Home is a launch surface, not a marketing wall. Tool screens prioritise the primary task, with optional explanation and search content after it.
5. **Consistent interaction.** Shared components, type, spacing, focus, selected, loading, empty, error and success states should behave consistently.
6. **Honest limitations.** Never invent data freshness, ratings, uptime, certifications, privacy protection or user counts.

## SEO and answer-engine requirements

- One descriptive title, description, canonical URL and social preview per indexable route.
- Semantic heading hierarchy with one visible H1 per page.
- Structured data must match visible content: Organization/WebSite, ItemList for the three published tools, SoftwareApplication per tool, FAQPage for visible FAQs and BreadcrumbList where appropriate.
- No fabricated review, aggregate-rating, certification or popularity schema.
- A crawlable home page with direct links to each tool.
- Keep `sitemap.xml`, `robots.txt`, `llms.txt`, page metadata, navigation, registry and FAQ copy aligned.
- Answer common questions directly on the page. FAQ answers used in JSON-LD must match visible answers.
- Do not keep thin or abandoned routes in the sitemap.

## Privacy and security

- No compulsory account, advertising trackers, bank connections, brokerage access or transaction execution.
- Chronos calculations run locally; selected dates may be placed in the page URL.
- Grocery checklist and household settings may be stored in this browser; the list must still work when storage is unavailable.
- Float keeps entries in page memory until an explicit guest-mode action; saved records remain in this browser.
- Float share links disclose encoded planner values. Base64 is not encryption; the user must consent before generating or copying a share link.
- Waitlist submissions are separate and must be described accurately.
- Keep Privacy and Security aligned with actual source behaviour.

## Delivery sequence

### Completed in this branch

- Replaced the marketing-style home experience with a three-tool launch dashboard.
- Added safe-area-aware mobile bottom navigation and larger touch targets.
- Kept tablet and desktop navigation as a separate wider layout.
- Aligned registry, FAQs, metadata, structured data, manifest shortcuts, sitemap, privacy and security copy.
- Removed old product implementation files, routes, API paths, tests, screenshots and Flutter placeholders from the current source tree.

### Release gates

- Run locked install, lint, unit tests and production build on GitHub Actions.
- Review the deployed preview at phone, tablet and desktop breakpoints, including dark mode, text scaling, touch navigation and safe-area insets.
- Run a focused accessibility audit: keyboard/focus, screen-reader names, contrast, reduced motion and error messaging.
- Verify rendered metadata, canonical URLs, sitemap, robots and FAQ/SoftwareApplication structured data in the built output.
- Confirm removed URLs return a deliberate not-found response and are no longer internally linked or indexed.
- Only after web parity is stable, decide whether to continue the separate Android scaffold. Do not claim a native build until an Android host project exists and Flutter tests, analysis and build pass.

## Acceptance checklist

- [ ] All three published tools work on 320–430px phone widths without horizontal overflow.
- [ ] Bottom navigation is visible, safe-area aware and does not obscure content or primary actions.
- [ ] Tablet and desktop layouts use the full width without becoming oversized phone cards.
- [ ] Home can be understood and used without scrolling through marketing content first.
- [ ] Every tool has one clear primary action and accessible feedback states.
- [ ] Indexable pages have unique metadata, canonical URLs and truthful structured data.
- [ ] Sitemap and `llms.txt` list only the current tools and public information pages.
- [ ] Privacy and Security accurately describe storage and outbound data.
- [ ] CI lint, tests and build pass; no gate is weakened to obtain a green result.
