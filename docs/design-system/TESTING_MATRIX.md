# Testing matrix

**Status:** planned acceptance checks for the mobile-first app shell. This file does not claim that the current branch has passed local or hosted checks.

## Functional

| Area               | Acceptance                                                                                                        |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Registry           | Exactly three published tools resolve: Chronos, Grocery Packs and Float. Planned ideas remain route-less.         |
| Navigation         | Home, Chronos, Grocery and Float tabs work on phones; desktop header provides equivalent navigation.              |
| Home               | Launches each current tool without a converter-led hero, duplicate product list or long preamble.                 |
| Chronos            | Seven readings, date navigation, comparisons and stated calendar caveats remain correct.                          |
| Grocery Packs      | Pack selection, household sizing, checklist, print and share work; blocked storage does not break the list.       |
| Float              | Sample, form validation, calculations, guest-mode save and share-consent flow behave as documented.               |
| Public information | FAQ, Privacy, Security, Terms, Status and About agree with current registry and code.                             |
| Discovery          | Sitemap, manifest shortcuts, canonical URLs, `llms.txt` and structured data contain only current published tools. |

## Responsive

| Viewport         | Acceptance                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------ |
| 320–430px        | Bottom tabs, no horizontal overflow, legible tool cards and visible primary controls.      |
| 600–900px        | Tablet layout uses space deliberately; no cramped desktop header or oversized phone cards. |
| 1024px and wider | Expanded desktop navigation and balanced content widths.                                   |

Test portrait and landscape, safe-area insets, browser chrome, keyboard overlays, reduced motion and system font scaling.

## Accessibility

Check semantic landmarks, one H1, accessible labels, visible focus, keyboard operation, screen-reader announcements, colour contrast, 44px touch targets and 200% text scaling. Interactive states need empty, loading, error and success feedback where relevant.

## SEO and AEO

Check unique titles/descriptions, canonical and social URLs, sitemap coverage, robots, JSON-LD validity, visible FAQ parity and internal links. Never use structured data to describe a tool not published in the route registry.

## Execution record

Record actual CI run URLs and outcomes here after branch checks complete. Firefox, Safari, physical phone/tablet and accessibility-tree testing remain separate evidence; do not infer them from a production build.
