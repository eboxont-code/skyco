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

## Phase 3 — Product surfaces

Apply the same status language inside each tool, without changing its job or engine.

- CurrenSee: keep source, time and stale/unavailable labels on the figure itself. Use `stale`, `unavailable` and `error` from this spec. Do not paint the page as live when the payload is a last-good cache.
- Chronos: keep the seven-system UI and UTC-noon parsing. Use the type scale and 44px targets on the date controls.
- My Finance Friend: keep the unsaved preview. Empty and error states use the spec, not a success colour.
- Grocery Packs: keep per-pack browser storage and the print path. No meal-plan framing.
- Float: keep guest storage and the Base64 share limit. The weekly result uses tabular figures.

Exit when each product page shows one primary action, a true empty/error/unavailable state, and no uptime dot.

## Phase 4 — Reading and resilience

- Charts stay source-backed. Chart series follow the same theme as the shell, including the `.dark` class when a toggle exists.
- Forms share the label, error and 16px type rules, including Support.
- Keyboard order on the converter, calendars and planner is checked at 390px and 1280px.
- Images keep the current `srcSet` behaviour. No new hero weight.

## Phase 5 — Finish

- A light/dark control that sets `data-theme` and remembers it only in optional browser storage.
- A pass over hub, five tools, and the trust pages for one voice: founder, specific, no unused claims.
- Only then consider any account, and only as an explicit opt-in. The published tools stay usable without one.

## Rollback

Revert the Phase 1–2 commit. Tokens, shell copy and badges move together. Product calculation files are untouched, so a revert does not migrate or delete visitor data.
