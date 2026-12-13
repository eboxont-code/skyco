# SkyCo design system

This is the visual and interaction contract for skyco.online. Phase 1 records the tokens and rules. Phase 2 applies them to the hub shell. Product tools keep their current jobs and data behaviour.

Contrast figures below were measured on 13 December 2026. Each OKLCH token was converted to sRGB with the CSS Color 4 OKLab matrices, then scored with the WCAG 2.2 relative-luminance formula. Body, link, button-label and status-badge text is AAA (7:1 or higher) unless a row says AA. Borders are scored as non-text UI contrast (3:1).

## Colour

Light is the default (`color-scheme: light` on `:root`). When the operating system asks for dark, and the page has no `data-theme="light"`, the same custom properties switch. `.dark` and `data-theme="dark"` carry the same dark values for a later manual toggle.

### Light surfaces and text

| Token | Value | Pair | Ratio |
| --- | --- | --- | --- |
| `--background` | `oklch(0.985 0.005 240)` | page | — |
| `--foreground` | `oklch(0.25 0.04 255)` | on background | 15.33 AAA |
| `--muted-foreground` | `oklch(0.40 0.03 255)` | on background | 8.81 AAA |
| `--muted-foreground` | same | on `--section-tint` `oklch(0.965 0.008 240)` | 8.32 AAA |
| `--link` | `oklch(0.34 0.08 250)` | on background | 11.26 AAA |
| `--primary-foreground` | `oklch(0.985 0.005 240)` | on `--primary` / `--button-fill` `oklch(0.34 0.08 250)` | 11.26 AAA |
| `--text-accent` | `oklch(0.38 0.12 240)` | on background | 9.19 AAA |
| `--ring` | `oklch(0.40 0.12 245)` | on background | 8.63 AAA |
| `--border` / `--input` | `oklch(0.62 0.02 245)` | on background | 3.48 UI |
| `--destructive-foreground` | near white | on `--destructive` `oklch(0.45 0.16 25)` | 7.75 AAA |
| white icon label | near white | on `--sky-bright` `oklch(0.48 0.13 230)` | 5.84 AA |

`--card` is `oklch(0.995 0.002 240)`. `--footer-surface` is `oklch(0.945 0.012 240)`. `--sky-azure` `oklch(0.42 0.12 245)` is the button hover fill and keeps white label text at AA or better.

### Dark surfaces and text

| Token | Value | Pair | Ratio |
| --- | --- | --- | --- |
| `--background` | `oklch(0.18 0.025 260)` | page | — |
| `--foreground` | `oklch(0.96 0.008 250)` | on background | 16.76 AAA |
| `--muted-foreground` | `oklch(0.84 0.015 250)` | on background | 11.53 AAA |
| `--muted-foreground` | same | on `--card` `oklch(0.23 0.028 260)` | 10.36 AAA |
| `--muted-foreground` | same | on `--sky-ice` `oklch(0.28 0.03 245)` | 8.92 AAA |
| `--link` | `oklch(0.82 0.08 230)` | on background | 10.96 AAA |
| `--primary-foreground` | near white | on `--button-fill` `oklch(0.42 0.11 245)` | 8.03 AAA |
| `--text-accent` | `oklch(0.82 0.08 220)` | on background | 11.02 AAA |
| `--ring` | `oklch(0.78 0.08 230)` | on background | 9.57 AAA |
| `--border` | `oklch(0.50 0.02 260)` | on background | 3.14 UI |
| `--destructive-foreground` | `oklch(0.16 0.03 260)` | on `--destructive` `oklch(0.72 0.14 25)` | 7.37 AAA |
| white icon label | near white | on `--sky-bright` `oklch(0.48 0.12 230)` | 5.92 AA |

`.text-sky-deep` resolves to `--link`, so links stay light on a dark page. `.bg-sky-deep` resolves to `--button-fill`, so the same name can still be a dark button with a light label.

### Status

Use these for state. Do not use a green dot to mean "the site is up".

| Tone | When to use it | Light text on tint | Dark text on tint |
| --- | --- | --- | --- |
| `published` | The route exists on skyco.online. Not an uptime probe. | 10.62 AAA | 10.81 AAA |
| `planned` | Named in the registry, no route yet. | 9.47 AAA | 10.76 AAA |
| `live` | A check just returned current data. Only after that check. | 9.91 AAA | 11.11 AAA |
| `stale` | A dated last-good value, labelled as such. | 9.04 AAA | 10.04 AAA |
| `warning` | The visitor should look before relying on the figure. | 9.93 AAA | 10.08 AAA |
| `error` | The last check failed. | 8.74 AAA | 10.13 AAA |
| `unavailable` | There is no usable value. | 9.47 AAA | 10.76 AAA |

Light tints sit near `oklch(0.94–0.96)` with foregrounds near `oklch(0.32–0.40)`. Dark tints sit near `oklch(0.30–0.32)` with foregrounds near `oklch(0.92–0.93)`. Exact values are the `--status-*` custom properties in `src/styles.css`.

`StatusBadge` shows the short label and puts the honest explanation in an `sr-only` span. The hub also prints the published-versus-uptime sentence in the product grid.

## Typography

The shell uses the existing system font stack. Hierarchy for hub and product pages:

| Role | Size | Weight | Line height |
| --- | --- | --- | --- |
| Page title | 2.25rem, 2.5rem from 640px | 800 | 1.15 |
| Section title | 1.875rem, 2.25rem from 640px | 800 | 1.25 |
| Card title | 1.25rem | 700 | 1.35 |
| Body | 1rem, 1.125rem for introductions | 400 | 1.65 |
| Meta | 0.875rem minimum | 600–700 | 1.5 |

Rates, dates, amounts and `output` elements use `font-variant-numeric: tabular-nums lining-nums`. Hub and product sections apply tabular figures so columns of numbers do not shift.

Do not set type below 12px. The stylesheet already lifts 10px and 11px utilities to 12px, and product meta to 14px.

## Space, radius, border, elevation

Spacing follows an 8px rhythm: 8, 16, 24, 32, 48, 64. Page gutters are 24px (`px-6`). The hub measure is 72rem (`max-w-6xl`); written pages stay at 48rem (`max-w-3xl`).

`--radius` is 0.5rem. Cards and fields use that radius or `rounded-xl`. Pills (primary actions, pair chips) use `rounded-full`.

Borders are 1px, colour `--border`. Do not rely on a border lighter than the 3:1 UI minimum.

Elevation is a 1px border plus, where a card must lift, `shadow-sm`. The cyan glow utility stays available and is not the default card treatment. Hover does not translate cards; motion is colour and border only.

## Components

| Piece | Rule |
| --- | --- |
| Buttons | `min-h-11` (44px). Primary uses `--button-fill` and `--primary-foreground`. Focus is a 2px `--ring` with 2px offset. Disabled is 50% opacity and not pointer-interactive. |
| Inputs and textareas | `min-h-11`, 16px type, full width, `min-w-0`. Visible focus ring. Placeholder uses `--muted-foreground`. |
| Selects | Trigger matches the input height and type size. |
| Cards | `--card` on `--background`, 1px border, internal padding 20–24px. One action per card on the hub. |
| Badges and alerts | Status tones above. Do not invent a "live" badge without a completed check. |
| Charts | Plot existing provider points only. Container has a title, a source line, and an empty or unavailable state. No filled-in days. |
| Date pickers | Chronos keeps UTC-noon parsing and the local calendar construction. Controls are 44px. |
| Empty | Say what is missing and the one action that fills it. |
| Loading | Name what is being asked for. No spinner that implies a live feed when the request has not started. |
| Error | Say the check failed and how to retry. Do not show a previous number as if it were current. |
| Unavailable | Say there is no usable value. This is distinct from planned (no route) and stale (old value, labelled). |
| Icons | Decorative icons are `aria-hidden`. A control with only an icon has an accessible name and a 44px target. |
| Forms | Every field has a visible label. Errors sit with the field. Support mail is `mailto:support@skyco.online` and is not sent until the visitor sends it from their mail app. |

## Motion

`prefers-reduced-motion: reduce` turns off smooth scrolling and collapses animation, transition and scroll durations. New motion must stay inside that query. Do not add hover translations.

## Theme

The header control offers System, Light and Dark. Each option is at least 44px. System removes `data-theme` and follows `prefers-color-scheme`, adding `.dark` only when the operating system is dark so chart series and the dark token block agree. Light sets `data-theme="light"` and removes `.dark`. Dark sets `data-theme="dark"` and adds `.dark`.

A blocking script in the document head reads `skyco.theme` before the stylesheet paints. The stored value is `system`, `light` or `dark`. Blocked storage leaves the page on System for that visit. The Privacy page names that key. Chart containers use `--chart-*`. `ChartStyle` emits the dark series for `.dark`, `data-theme="dark"`, and `prefers-color-scheme: dark` unless the page sets `data-theme="light"`.
