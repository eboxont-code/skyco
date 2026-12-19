# Testing matrix

**Authority:** This is a supporting verification reference for the P1–P9 master plan. It records acceptance checks, not proof that the current branch or production site has passed them.

## Functional

| Area | Acceptance |
|---|---|
| Registry | Exactly the current published tools resolve: Chronos, Grocery Packs and Float. Planned ideas remain route-less until actually approved and published. |
| Navigation | Product and site navigation works on phones; desktop and tablet navigation provide equivalent access. |
| Home | The homepage delivers the P3 premium showroom narrative, presents all three current products clearly and demonstrates genuine product interfaces without burying the tools under excessive marketing. |
| Chronos | Seven readings, date navigation, comparisons and stated calendar caveats remain correct. |
| Grocery Packs | Pack selection, household sizing, checklist, print and share work; blocked storage does not break the list. |
| Float | Sample, form validation, calculations, guest-mode save and share-consent flow behave as documented. |
| Public information | FAQ, Privacy, Security, Terms, Status, Support and About agree with the current registry and implementation. |
| Discovery | Sitemap, manifest shortcuts, canonical URLs, machine-readable site content and structured data contain only current published tools. |

## Responsive

| Viewport | Acceptance |
|---|---|
| 320–430px | No horizontal overflow; touch navigation, previews and primary controls remain legible and usable. |
| 600–900px | Tablet layout uses space deliberately; no cramped desktop header or oversized phone cards. |
| 1024px and wider | Expanded desktop navigation, balanced content widths and polished product presentations. |

Test portrait and landscape, safe-area insets, browser chrome, keyboard overlays, reduced motion and system font scaling.

## Accessibility

Check semantic landmarks, one visible H1 per page, accessible labels, visible focus, keyboard operation, screen-reader announcements, colour contrast, touch target sizes and 200% text scaling. Interactive states need empty, loading, error and success feedback where relevant. Preserve browser zoom.

## SEO and answer-engine checks

Check unique titles and descriptions, canonical and social URLs, sitemap coverage, robots, JSON-LD validity, visible FAQ parity and internal links. Never use structured data to describe a tool not published in the route registry.

## Performance and release

Check Core Web Vitals targets separately for mobile and desktop where suitable evidence is available: LCP ≤ 2.5 seconds, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile. Verify the production build, image and font loading, primary interaction responsiveness and route behaviour.

## Execution record

Record actual CI run URLs, preview URLs, test commands, device/browser coverage and outcomes after checks complete. Firefox, Safari, physical phone/tablet and accessibility-tree testing remain separate evidence; do not infer them from a production build.
