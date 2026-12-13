# Testing matrix

Checked on 13 December 2026 against commit work for Phases 4 and 5. Status means what was actually run in that check, not a claim about every browser on earth.

`bun test`: 261 pass, 1 skip, 0 fail. The skip is the existing client-bundle key check, which does not run without its fixture environment.

`bun run build`: succeeded. The output is a Cloudflare worker. `vite preview` then returns 500 because it looks for `dist/server/server.js`, which this build does not emit. Browser checks used the Vite dev server on port 5173.

Headless Chrome (`/usr/bin/google-chrome`) opened the dev server at 390px and 1280px.

## Functional

| Check | Status | Evidence |
| --- | --- | --- |
| Five tools still resolve at their routes | Pass | Registry tests; Chrome opened `/currensee`, `/chronos`, `/finance-friend`, `/grocery`, `/float` |
| No sign-in wall and no new account UI | Pass | Source review. Optional accounts are a document only |
| Theme System / Light / Dark | Pass | Chrome at 390 and 1280. Light sets `data-theme="light"` and removes `.dark`. Dark sets both. System clears the attribute and follows the OS |
| Theme persistence | Pass | `localStorage["skyco.theme"]` became `light`, `dark`, then `system` after the control was used |
| Blocked theme storage | Pass in unit test | `theme.test.ts` throws on get and set and expects System plus a failed write. Not repeated inside Chrome |
| Privacy names `skyco.theme` | Pass | `privacy-security.test.ts` |
| CurrenSee, Chronos, Finance, Grocery, Float engines | Pass | Existing fixture tests, unchanged calculation files |
| FAQ JSON-LD matches answer text | Pass | `seo-phase.test.ts` |
| No ratings in structured data | Pass | `product-seo.test.ts` and `seo-phase.test.ts` |
| Support does not say Status watches every product | Pass | `seo-phase.test.ts` |
| `llms.txt` still says 5 products are live today | Pass | `llms-content.test.ts` |

## Responsive

| Viewport | Pages | Horizontal overflow | Theme control | Status |
| --- | --- | --- | --- | --- |
| 390px | Hub, five tools, About, FAQ, Support, Status, Privacy, Security, Terms, Changelog | 0px | Each option at least 44 by 44 CSS pixels | Pass in headless Chrome, light scheme |
| 768px | — | — | — | Not opened in this run. Layout uses the same wrapping header as 390 and the desktop nav from 768 |
| 1280px | Hub, CurrenSee, Support, Privacy, plus CurrenSee theme toggles | 0px | Same 44px options | Pass in headless Chrome, dark scheme for the page sweep and both schemes for the toggle |

## Cross-browser

| Browser | Status |
| --- | --- |
| Headless Chrome on Linux | Pass, as above |
| Firefox | Not run |
| Safari or iOS | Not run |
| A physical phone | Not run |

## Accessibility

| Check | Status | Evidence |
| --- | --- | --- |
| Skip link, `header`, `main#main-content`, `footer` | Pass | Present on the pages opened in Chrome |
| One `h1` per opened route | Pass | Chrome count was 1 |
| Theme radiogroup name "Colour theme" | Pass | Source and Chrome keyboard: ArrowRight moved System → Light → Dark → System |
| Focus outline on the theme control | Pass | Computed outline width was at least 2px on the focused option |
| `prefers-reduced-motion` | Pass in source | Existing CSS collapses animation and transition. No new hover translation. The support cards no longer lift on hover |
| Form errors linked with `aria-invalid` and `aria-describedby` | Pass in source | Contact, waitlist, CurrenSee amount and alerts, Chronos date, Finance line, Float entry fields. Not every invalid submit was clicked in Chrome |
| Status rate line | Pass in source | `role="status"` and `aria-live="polite"` on the manual USD to EUR result |
| Contrast tokens | Unchanged | Phase 1 measurements in `SPEC.md` still describe the tokens. This phase did not retune colours |
| Hydration | Pass | Boot script plus `suppressHydrationWarning` on `<html>`. Chrome reported no hydration mismatch after that |

## Edge cases

| Case | What happens | Status |
| --- | --- | --- |
| OS dark, no stored theme | Page uses dark tokens and `.dark`, with no `data-theme` | Pass in Chrome |
| OS dark, visitor chooses Light | Light tokens, `.dark` removed, value `light` stored | Pass in Chrome |
| Stored value is anything other than `light`, `dark`, or `system` | Treated as System | Pass in unit test |
| Storage throws | Choice applies for the visit only. The live region says the browser did not keep it | Unit test for the write failure. The sentence is in `ThemeSwitch` |
| CurrenSee replaces the URL as it converts | The first document navigation can abort (`ERR_ABORTED`) and the page still shows the converter | Seen in Chrome. Existing behaviour |
| Rate provider down | CurrenSee shows stale or unavailable, not a fresh figure | Existing rate tests. Not re-clicked against a dead network in Chrome |
| Float share | Still created only after confirmation. Still Base64, not encryption | Existing Float tests |
| Grocery storage blocked | List still works for the visit | Existing grocery fixture. Not re-run in Chrome with storage disabled |

## Stress

Not run as a load test. The build still warns that `calendars.observances` and `FloatPlanner` chunks are over 500 kB. Those chunks were already large. This change did not add a dependency. Theme code is a short inline script plus a small header control.

## Known limits

- 768px was not screenshotted.
- Firefox, Safari, and a physical phone were not used.
- Production Cloudflare preview was not booted locally.
- Continuous uptime monitoring still does not exist. Status remains a route list plus one manual rate check.
