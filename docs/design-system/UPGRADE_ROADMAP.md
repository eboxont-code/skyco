# SkyCo upgrade roadmap

Phase 1 and Phase 2 are the work in this change: a contrast-checked token set, shared control sizes, and a hub shell that lists the five published tools the same way everywhere. Phases 3 to 5 stay on the current TanStack Start site and the five first-party routes.

## Audit (13 December 2026)

Reviewed https://skyco.online and this repository together: home, CurrenSee, Chronos, My Finance Friend, Grocery Packs, Float, About, FAQ, Support, Status, Privacy and Security.

What was already true:

- Five tools resolve at `/currensee`, `/chronos`, `/finance-friend`, `/grocery` and `/float`.
- Privacy names those five. Status says published is not continuous uptime monitoring.
- Footer and nav are shared through `PageShell` and `ProductPage`.
- Touch height, skip link and reduced motion already existed in places.

Gaps this change closes:

- Product cards and product pages used a green "Live" dot for every published route. That reads as an uptime light. Status already denied that meaning.
- The FAQ "What is SkyCo?" answer described four jobs and left out Float. The account answer said five tools.
- The FAQ said tools do not retain entries after you leave. CurrenSee, Grocery Packs and Float guest data do stay in this browser. The FAQ also said Status checks every product when the page loads. The page only lists routes and offers one manual USD to EUR check.
- Grocery marketing mentioned cooking and meal plans. The product job is a ready shopping list.
- Hub type, gradient headings and 36px controls were weaker than the rest of the touch-target work.
- Light borders and some sky text colours were softer than WCAG UI and text contrast. Dark tokens existed but were not the system palette and were not checked as a set.
- Desktop header hid FAQ. Mobile header hid Privacy, Terms and Security.

Left as recorded limits, not rewritten here:

- `llms.txt` still says "5 products are live today" because the registry test locks that sentence. In that file, "live" means a shipped route, not an uptime probe.
- Changelog entries that say "four tools" are history from before Float shipped.
- "Family of four" on Grocery Packs is a household size on the list, not a count of products.
- Preview-auth and the Vite config package still name their tooling host. Those files are build and preview plumbing, not public copy.

## Principle conflicts

1. **Honest live states.** A green "Live" badge, and the old FAQ status answer, conflicted with the status page. The shell now says Published, with the uptime limit in the grid and in the badge's accessible name. The `live` token exists for a check that has actually returned.
2. **Local-first privacy.** The old FAQ storage answer denied browser storage the privacy page already discloses. The FAQ and the homepage teaser now match that disclosure.
3. **One job, no cookery framing.** Grocery copy that talked about cooking and meal plans conflicted with the shopping-list job and with the public-copy rule. Removed.
4. **No account wall.** About said "most" tools need no account and spoke as if sign-in already existed. The five published tools do not ask for an account. About now says that.
5. **Dark theme without a switch.** Following the OS dark preference is implemented. Someone who wants the light theme while the OS is dark cannot override it until a later toggle sets `data-theme`. Flagged, not blocked: contrast for both themes is in the spec.
6. **Free core and no ads.** Unchanged. No sign-up wall, no account requirement, no ad slots.

## Preserved

- The five product jobs, paths and registry, including planned Budget & Expenses and Daily Notes with no routes.
- Free use, no account, no ads.
- Browser storage behaviour for CurrenSee, Grocery Packs and Float, and page-memory behaviour for Chronos and My Finance Friend.
- Privacy and Security disclosures, including Base64-is-not-encryption and the manual status rate check.
- Rate, calendar, parser and list calculation code.
- Popular currency-pair links, WebMCP product and contact tools, skip link, and the shared header/footer frame.
- Historical changelog wording.

## Changed in Phases 1–2

- Token set in `src/styles.css` for light, dark, link, button fill and the seven status tones, with the contrast table in `docs/design-system/SPEC.md`.
- Buttons, inputs, selects and textareas use a 44px minimum and a 2px focus ring. Badges and alerts accept status tones.
- Homepage: value line, five-tool grid with Published badges and source notes, philosophy, trust strip, FAQ teaser, and `support@skyco.online`.
- Header shows Products, About, Status, FAQ and Support. Mobile header adds Privacy, Terms and Security. Footer Help includes Status.
- FAQ, About and Grocery marketing copy corrected as listed above.
- Product and status badges use `StatusBadge` instead of a green dot.

## Phase 3 — Product surfaces (complete)

Applied on 13 December 2026. Each tool keeps its job and calculation path. Fresh is the existing `live` badge label, and it is used only when a rate payload is present and is not stale or a failed refresh.

### Preserved

- Free core use, no account, no sign-up wall, no ads.
- CurrenSee rate labels locked by `src/lib/rate-freshness-labels.test.ts`, including source, reference date, stale, NRB fallback, unavailable and empty history.
- Chronos seven-system list, UTC-noon parsing and the existing Hijri and Nepali festival sentences.
- My Finance Friend parser and the five-item page-memory list. The parser is synchronous, so there is no loading spinner.
- Grocery pack items, quantities, per-pack storage keys and the print path. Packs are static, so there is no loading state.
- Float guest storage, sample start, and the confirmed Base64 share. The share URL is still created only from the confirmation action.
- Rate, calendar, parser and list engines.

### Changed

- CurrenSee: input stays the field; the converted amount is the larger tabular figure. Fresh, Stale or Error sits on the figure. The chart uses `--chart-1` inside a bordered frame, with 7-day and 30-day controls and the existing loading and empty sentences. Favourites, copy and share keep their status text. A local-storage sentence matches Privacy.
- Pair pages use the same Fresh, Stale or Unavailable badge without changing the locked sentences.
- Chronos: date controls stay at least 44px, readings use tabular figures, and a browser-calendar boundary sentence sits with the existing lunar disclaimer. Comparison and date of birth stay in page memory.
- My Finance Friend: empty, ambiguous and unrecognised lines use unavailable, warning and error tones. A ready preview is structured, not a Fresh badge. Copy CSV, print and the page-memory sentence stay local.
- Grocery Packs: pack notes describe shopping lists. Checklist rows are 44px. Copy, share and print remain. The local-storage sentence includes the blocked-storage case.
- Float: the weekly amount is the prominent tabular figure. Sample mode uses the warning tone. A short window uses the error tone. Copy summary and print do not create a share link. The chart uses `--chart-1` through `--chart-3` and an empty state when the window has no amounts. Positive totals use the status foreground instead of a dark green that disappeared in dark mode.
- `ChartStyle` follows the operating-system dark preference as well as `.dark` and `data-theme`. The manual light/dark switch is still Phase 5.
- The terms grocery bullet no longer describes meal-plan suggestions. Quantities are sample shopping amounts, not nutrition advice.

### Principle conflicts

1. **Fresh versus published.** The hub stays Published. Fresh is reserved for a current rate payload. Finance, Grocery and Float success states do not use it.
2. **No cookery framing.** An Easy Week note still said "dinners", and the terms page still mentioned meal-plan suggestions. Both now describe shopping lists.
3. **Dark charts.** Phase 1–2 left chart series on `.dark` only, so an operating-system dark page kept light-theme series colours. Series now follow the same preference as the shell. A visitor still cannot force light while the OS is dark.
4. **Honest loading.** Finance and Grocery do not pretend to fetch. Empty and error copy is shown instead of a spinner.

Exit met: each product page has one primary action (convert, read the date, parse the line, tick the list, read the weekly amount), a true empty or error state, and no uptime dot on the figure.

## Phase 4 — Reading and resilience (complete)

Applied on 13 December 2026. Calculation engines were not changed.

### Before

- Organization structured data pointed its logo at a host asset path rather than `/icons/icon-512.png`.
- The homepage description was cut at 158 characters, and the social description said "Live products".
- The CurrenSee document title said "Live currency", which reads like an uptime claim.
- Support said the Status page checks each product live. Status only lists routes and runs one manual USD to EUR check.
- Tool pages explained sources inside the tool, with the related-tool list further down. There was no shared below-tool note.

### After

- Hub, five tools, About, FAQ, Support, Status, Privacy, Security, Terms and Changelog keep unique titles, descriptions and canonical URLs. Each of those routes has one `h1`, from `Hero`, `ProductPage` or `PageShell`.
- Organization JSON-LD uses the first-party icon, `support@skyco.online`, and the five published tools. SoftwareApplication stays on tool pages. FAQPage is built from the same answer text the FAQ shows. No ratings or reviews.
- Each tool page adds "Before you rely on it" after the tool: three steps, where the data stays, and two related tools.
- `llms.txt` still says "5 products are live today" because the registry test locks that sentence. In that file, "live" means a shipped route.

Charts stay source-backed. Support and tool forms keep visible labels, `aria-invalid` and `aria-describedby` where a field can fail. Images keep the existing `srcSet` and width/height. No new hero image.

The outline is `docs/design-system/SEO_CONTENT_OUTLINE.md`.

## Phase 5 — Finish (complete)

Applied on 13 December 2026.

### Before

- Colour followed the operating system only. A visitor could not keep light while the device was dark.
- Privacy did not name a theme key, because the control did not exist.
- About, FAQ and Status did not show `support@skyco.online` as an address. Support did, lower on the page.
- Optional accounts were a sentence in the roadmap, not a spec. No login wall existed, and none was added.

### After

- The header control offers System, Light and Dark, each at least 44px, as a radiogroup. A blocking head script reads `skyco.theme` before paint and sets or removes `data-theme` and `.dark`.
- System follows `prefers-color-scheme` and adds `.dark` when the device is dark. Light forces light. Dark forces dark. A blocked write keeps the choice for the visit and says so in a polite live region.
- Privacy and Security name `skyco.theme` and the three values. The updated date on both pages is 13 December 2026.
- About, FAQ, Support, Status, Privacy and Security show `support@skyco.online`.
- Optional accounts and soft sustainability are specified in `docs/design-system/OPTIONAL_ACCOUNTS_AND_SUSTAINABILITY.md`. The published tools still open with no account.
- The checklists are in `docs/design-system/TESTING_MATRIX.md`.

## Preserved versus changed

### Preserved

- Free core use, no account, no sign-up wall, no ads, no paywall on the five tools.
- The five jobs, paths and engines: rates, calendars, the trade parser, grocery lists, Float totals.
- Browser storage for CurrenSee, Grocery Packs and Float guest data. Page memory for Chronos comparison and date of birth, and for My Finance Friend.
- Base64 share links are still not encryption. Float still asks before creating one.
- Published is still not continuous uptime monitoring. Fresh is still only a current rate payload.
- Historical changelog wording, including entries that say "four tools".
- `llms.txt` "5 products are live today".

### Changed in Phases 4–5

- Theme preference, documented and optional.
- Titles, descriptions, Organization logo URL, below-tool notes, and the false Status sentence on Support.
- CurrenSee's public tagline now says "reference converter" rather than "Live currency".
- Trust pages name the support address in the first screen of each.

## Next

1. Leave accounts unbuilt until a real cross-device job is chosen. Favourites, grocery checks and Float guest entries are the only candidates, and each must stay usable with storage blocked.
2. Do not add a site-wide uptime badge. A green light still needs a real check.
3. The Android client still needs a documented versioned HTTP adapter before it calls rates. `getRate` remains a server function.
4. Do not describe Float share links as encrypted, and do not send guest entries to a server without a reviewed design and an explicit opt-in.
5. iOS is outside this milestone.

## Rollback

Revert the Phase 4–5 commit for the theme control, SEO copy, trust wording and design-system docs. Revert the Phase 1–2 commit for the shell, and the Phase 3 commit for the tool surfaces. Product calculation files stay untouched, so a revert does not migrate or delete visitor data. `skyco.theme` is a single localStorage value; leaving it behind is harmless, and clearing site data removes it.
