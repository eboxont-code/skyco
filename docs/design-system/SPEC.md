> **Plan authority:** This file describes the current implemented design-system baseline. It is a supporting technical reference, not a competing brand plan or a final approval of the future visual identity. P2 of MASTER_PLAN.md governs the premium SkyCo design direction and must review these tokens and components. Retain existing values only where they support the approved direction, accessibility and verified implementation.

# SkyCo design system

This is the visual and interaction contract for skyco.online. Phase 1 records the tokens and rules. Phase 2 applies them to the hub shell. Product tools keep their current jobs and data behaviour.

Contrast figures below were measured on 13 December 2026. Each OKLCH token was converted to sRGB with the CSS Color 4 OKLab matrices, then scored with the WCAG 2.2 relative-luminance formula. Body text stays AAA. Links and button labels are AA (4.5:1) so the sky accent can stay bright. Card borders are hairlines. Field borders are scored as non-text UI contrast (3:1).

## Colour

Light is the default (`color-scheme: light` on `:root`). When the operating system asks for dark, and the page has no `data-theme="light"`, the same custom properties switch. `.dark` and `data-theme="dark"` carry the same dark values for a later manual toggle.

### Light surfaces and text

| Token                                    | Value                    | Pair                                     | Ratio      |
| ---------------------------------------- | ------------------------ | ---------------------------------------- | ---------- |
| `--background`                           | `oklch(0.992 0.004 230)` | page canvas                              | —          |
| `--card`                                 | `oklch(1 0 0)`           | cards                                    | —          |
| `--foreground`                           | `oklch(0.24 0.035 255)`  | on background                            | 15.7 AAA   |
| `--muted-foreground`                     | `oklch(0.42 0.028 255)`  | on background                            | 8.1 AAA    |
| `--link` / `--primary` / `--button-fill` | `oklch(0.522 0.148 250)` | white label on the fill                  | 5.47 AA    |
| `--link`                                 | same                     | on background                            | 5.2 AA     |
| `--text-accent`                          | `oklch(0.50 0.14 245)`   | on background                            | AA         |
| `--ring`                                 | `oklch(0.522 0.148 250)` | focus ring                               | —          |
| `--border`                               | `oklch(0.91 0.008 240)`  | card hairline                            | decorative |
| `--input`                                | `oklch(0.62 0.025 250)`  | on background                            | 3.63 UI    |
| `--destructive-foreground`               | near white               | on `--destructive` `oklch(0.45 0.16 25)` | 7.75 AAA   |

`--footer-surface` is `oklch(0.968 0.01 235)`. `--button-fill-hover` `oklch(0.48 0.12 250)` is the pressed sky and keeps white label text above 6:1. `--sky-bright` is a decorative glow only. `.text-sky-bright` still resolves to `--text-accent`.

### Dark surfaces and text

| Token                      | Value                   | Pair                                      | Ratio      |
| -------------------------- | ----------------------- | ----------------------------------------- | ---------- |
| `--background`             | `oklch(0.16 0.028 262)` | midnight page                             | —          |
| `--card`                   | `oklch(0.21 0.032 262)` | elevated card                             | —          |
| `--foreground`             | `oklch(0.97 0.006 250)` | on background                             | AAA        |
| `--muted-foreground`       | `oklch(0.84 0.015 250)` | on background                             | AAA        |
| `--link` / `--text-accent` | `oklch(0.80 0.12 230)`  | on background                             | 9.8 AAA    |
| `--primary-foreground`     | `oklch(0.17 0.04 262)`  | on `--button-fill` `oklch(0.78 0.12 230)` | 9.8 AAA    |
| `--ring`                   | `oklch(0.80 0.12 230)`  | focus ring                                | —          |
| `--border`                 | `oklch(1 0 0 / 12%)`    | translucent hairline                      | decorative |
| `--input`                  | `oklch(0.58 0.02 255)`  | on `--card`                               | 4.0 UI     |
| `--destructive-foreground` | `oklch(0.16 0.03 260)`  | on `--destructive` `oklch(0.72 0.14 25)`  | 7.37 AAA   |

`.text-sky-deep` resolves to `--link`, so links stay luminous on a dark page. `.bg-sky-deep` resolves to `--button-fill`, a luminous sky fill with dark label text.

### Tool accents

Each published tool sets `--tool` from `data-tool`. Light values are dark enough for white icon and button labels. Dark values are luminous, so badges and buttons switch to dark label text.

| Tool                | `data-tool`     | Light                  | Dark                   |
| ------------------- | --------------- | ---------------------- | ---------------------- |
| Chronos             | `chronos`       | `oklch(0.50 0.10 75)`  | `oklch(0.82 0.12 85)`  |
| SkyCo Grocery Packs | `grocery-packs` | `oklch(0.48 0.14 148)` | `oklch(0.80 0.13 150)` |
| Float               | `float`         | `oklch(0.48 0.18 285)` | `oklch(0.74 0.14 290)` |

### Status

Use these for state. Do not use a green dot to mean "the site is up".

| Tone          | When to use it                                             | Light text on tint | Dark text on tint |
| ------------- | ---------------------------------------------------------- | ------------------ | ----------------- |
| `published`   | The route exists on skyco.online. Not an uptime probe.     | 10.62 AAA          | 10.81 AAA         |
| `planned`     | Named in the registry, no route yet.                       | 9.47 AAA           | 10.76 AAA         |
| `live`        | A check just returned current data. Only after that check. | 9.91 AAA           | 11.11 AAA         |
| `stale`       | A dated last-good value, labelled as such.                 | 9.04 AAA           | 10.04 AAA         |
| `warning`     | The visitor should look before relying on the figure.      | 9.93 AAA           | 10.08 AAA         |
| `error`       | The last check failed.                                     | 8.74 AAA           | 10.13 AAA         |
| `unavailable` | There is no usable value.                                  | 9.47 AAA           | 10.76 AAA         |

Light tints sit near `oklch(0.94–0.96)` with foregrounds near `oklch(0.32–0.40)`. Dark tints sit near `oklch(0.30–0.32)` with foregrounds near `oklch(0.92–0.93)`. Exact values are the `--status-*` custom properties in `src/styles.css`.

`StatusBadge` shows the short label and puts the honest explanation in an `sr-only` span. The Status page states that a published route is not continuous uptime monitoring. Hub cards do not repeat that sentence or a Published pill.

## Typography

The shell uses the existing system font stack. Hierarchy for hub and product pages:

| Role          | Size                                         | Weight  | Line height |
| ------------- | -------------------------------------------- | ------- | ----------- |
| Page title    | 2.5rem, 3.25rem from 640px, tracking -0.04em | 800     | 1.05        |
| Section title | 1.875rem, 2.25rem from 640px                 | 800     | 1.25        |
| Card title    | 1.25rem                                      | 700     | 1.35        |
| Body          | 1rem, 1.125rem for introductions             | 400     | 1.65        |
| Meta          | 0.875rem minimum                             | 600–700 | 1.5         |

Rates, dates, amounts and `output` elements use `font-variant-numeric: tabular-nums lining-nums`. Hub and product sections apply tabular figures so columns of numbers do not shift.

Do not set type below 12px. The stylesheet already lifts 10px and 11px utilities to 12px, and product meta to 14px.

## Space, radius, border, elevation

Spacing follows an 8px rhythm: 8, 16, 24, 32, 48, 64. Page gutters are 24px (`px-6`). The hub measure is 72rem (`max-w-6xl`); written pages stay at 48rem (`max-w-3xl`).

`--radius` is 0.5rem. Cards and fields use that radius or `rounded-xl`. Pills (primary actions, pair chips) use `rounded-full`.

Cards and layout sections use a 1px hairline, `--border` (about 91% lightness in light mode, translucent white in dark mode), plus `--shadow-elevate`. Inputs, selects and textareas use `--input`, which stays at or above 3:1 against the surface behind them. Focus rings stay 2px `--ring` with a 2px offset.

Tool cards may lift 3px on hover. `prefers-reduced-motion: reduce` removes that movement. The cyan glow utility stays available for primary actions.

## Components

| Piece                | Rule                                                                                                                                                                              |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons              | `min-h-11` (44px). Primary uses `--button-fill` and `--primary-foreground`. Focus is a 2px `--ring` with 2px offset. Disabled is 50% opacity and not pointer-interactive.         |
| Inputs and textareas | `min-h-11`, 16px type, full width, `min-w-0`. Visible focus ring. Placeholder uses `--muted-foreground`.                                                                          |
| Selects              | Trigger matches the input height and type size.                                                                                                                                   |
| Cards                | White `--card` on the ice canvas, hairline border, soft shadow, internal padding 20–24px. Hub cards use a per-tool accent on the badge, top rule and action. One action per card. |
| Badges and alerts    | Status tones above. Do not invent a "live" badge without a completed check.                                                                                                       |
| Charts               | Plot existing provider points only. Container has a title, a source line, and an empty or unavailable state. No filled-in days.                                                   |
| Date pickers         | Chronos keeps UTC-noon parsing and the local calendar construction. Controls are 44px.                                                                                            |
| Empty                | Say what is missing and the one action that fills it.                                                                                                                             |
| Loading              | Name what is being asked for. No spinner that implies a live feed when the request has not started.                                                                               |
| Error                | Say the check failed and how to retry. Do not show a previous number as if it were current.                                                                                       |
| Unavailable          | Say there is no usable value. This is distinct from planned (no route) and stale (old value, labelled).                                                                           |
| Icons                | Decorative icons are `aria-hidden`. A control with only an icon has an accessible name and a 44px target.                                                                         |
| Forms                | Every field has a visible label. Errors sit with the field. Support mail is `mailto:support@skyco.online` and is not sent until the visitor sends it from their mail app.         |

## Motion

`prefers-reduced-motion: reduce` turns off smooth scrolling, collapses animation, transition and scroll durations, and cancels the tool-card hover lift. New motion must stay inside that query.

## Theme

The header control offers System, Light and Dark as a compact icon group. Each option is at least 44px and named for assistive technology. The header is a frosted surface (`backdrop-blur`) once the page scrolls. System removes `data-theme` and follows `prefers-color-scheme`, adding `.dark` only when the operating system is dark so chart series and the dark token block agree. Light sets `data-theme="light"` and removes `.dark`. Dark sets `data-theme="dark"` and adds `.dark`.

A blocking script in the document head reads `skyco.theme` before the stylesheet paints. The stored value is `system`, `light` or `dark`. Blocked storage leaves the page on System for that visit. The Privacy page names that key. Chart containers use `--chart-*`. `ChartStyle` emits the dark series for `.dark`, `data-theme="dark"`, and `prefers-color-scheme: dark` unless the page sets `data-theme="light"`.
