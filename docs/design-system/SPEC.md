# SkyCo design system

> **Plan authority:** This file describes the current implemented design-system baseline. It is a supporting technical reference, not a competing brand plan or a final approval of the future visual identity. P2 of MASTER_PLAN.md governs the premium SkyCo design direction and must review these tokens and components. Retain existing values only where they support the approved direction, accessibility and verified implementation.

This is the visual and interaction contract for skyco.online. P2 establishes reusable brand tokens, component rules and responsive foundations. P3 applies the system to the homepage and P4 applies it to the three product experiences. The visual language is shared; each product keeps its own job, data behaviour and restrained identity accent.

Revised light-mode contrast figures below were recalculated on 19 December 2026. OKLCH tokens were converted to sRGB with the CSS Color 4 OKLab matrices, then scored with the WCAG 2.2 relative-luminance formula. Body and muted text remain AAA; SkyCo blue text and button labels remain AA (at least 4.5:1). Card borders are decorative hairlines. Field borders are scored as non-text UI contrast (at least 3:1). Dark-mode figures are retained from the previous audit.

## Colour

Light is the default (`color-scheme: light` on `:root`). When the operating system asks for dark, and the page has no `data-theme="light"`, the same custom properties switch. `.dark` and `data-theme="dark"` carry the same dark values for a later manual toggle.

### Light surfaces and text

| Token                                    | Value                    | Pair                                     | Ratio      |
| ---------------------------------------- | ------------------------ | ---------------------------------------- | ---------- |
| `--background`                           | `oklch(0.985 0.008 90)` | page canvas                              | —          |
| `--card`                                 | `oklch(0.997 0.003 90)`           | cards                                    | —          |
| `--foreground`                           | `oklch(0.22 0.022 255)`  | on background                            | 16.58 AAA   |
| `--muted-foreground`                     | `oklch(0.43 0.025 255)`  | on background                            | 7.76 AAA    |
| `--link` / `--primary` / `--button-fill` | `oklch(0.522 0.148 250)` | white label on the fill                  | 5.47 AA    |
| `--link`                                 | same                     | on background                            | 5.24 AA     |
| `--text-accent`                          | `oklch(0.50 0.14 245)`   | on background                            | 5.63 AA    |
| `--ring`                                 | `oklch(0.522 0.148 250)` | focus ring                               | —          |
| `--border`                               | `oklch(0.89 0.012 85)`  | card hairline                            | decorative |
| `--input`                                | `oklch(0.63 0.02 255)`  | on background                            | 3.35 UI    |
| `--destructive-foreground`               | near white               | on `--destructive` `oklch(0.45 0.16 25)` | 7.75 AAA   |

`--footer-surface` is `oklch(0.95 0.012 90)`. `--button-fill-hover` `oklch(0.48 0.12 250)` is the pressed sky and keeps white label text above 6:1. `--sky-bright` is a decorative glow only. `.text-sky-bright` still resolves to `--text-accent`.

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

The shell uses a local-first premium sans stack: Inter when already available, followed by SF Pro Display, the operating-system UI font and platform sans fallbacks. No remote font request is added. The shared type tokens are `--type-display` (`clamp(2.5rem, 5vw, 3.25rem)`), `--type-heading` (`clamp(1.875rem, 3.5vw, 2.25rem)`), `--type-card-title` (1.25rem), `--type-lead` (1.125rem), `--type-body` (1rem) and `--type-meta` (0.875rem). Use the matching `.skyco-display`, `.skyco-heading`, `.skyco-card-title`, `.skyco-lead`, `.skyco-body` and `.skyco-meta` classes instead of inventing near-duplicate type styles. Hierarchy for hub and product pages:

| Role          | Size                                         | Weight  | Line height |
| ------------- | -------------------------------------------- | ------- | ----------- |
| Page title    | `clamp(2.5rem, 5vw, 3.25rem)`, tracking -0.04em | 800     | 1.05        |
| Section title | `clamp(1.875rem, 3.5vw, 2.25rem)`, tracking -0.03em | 800 | 1.25 |
| Card title    | 1.25rem                                      | 700     | 1.35        |
| Body          | 1rem, 1.125rem for introductions             | 400     | 1.65        |
| Meta          | 0.875rem minimum                             | 600–700 | 1.5         |

Rates, dates, amounts and `output` elements use `font-variant-numeric: tabular-nums lining-nums`. Hub and product sections apply tabular figures so columns of numbers do not shift.

Do not set type below 12px. The stylesheet already lifts 10px and 11px utilities to 12px, and product meta to 14px.

## Space, radius, border, elevation

Spacing uses a 4px base with an 8px major rhythm: 8, 16, 24, 32, 48, 64. The shared page gutter is `clamp(1.25rem, 4vw, 2.5rem)`; the main content maximum is 76rem, product preview measure is 64rem and reading measure is 48rem. Section rhythm is `clamp(3.5rem, 7vw, 6rem)`. The `.skyco-container`, `.skyco-product`, `.skyco-reading` and `.skyco-section` primitives centralise these values. The fixed phone header uses a separate `--compact-gutter: 0.75rem` and `.skyco-header-container` so the brand, theme controls and menu fit one row at 320px without shrinking 44px touch targets. Live product experiences and genuine screenshots use `.skyco-preview-frame` so each preview shares one restrained border, radius and elevation treatment. Never substitute a concept image or invented feature for a real working interface.

`--radius` is 0.75rem. Shared cards use a 1rem–1.25rem radius; controls use a consistent 0.75rem radius. Reserve full pills for compact chips and status labels rather than making every surface or action a pill.

Cards and layout sections use a 1px warm-neutral hairline plus a very soft, low-spread `--shadow-elevate`. Inputs, selects and textareas use `--input`, which stays at or above 3:1 against the surface behind them. Focus rings stay 2px `--ring` with a 2px offset. Avoid ornamental glass layers, heavy shadows and gradients that compete with content.

Tool cards may lift 3px on hover. `prefers-reduced-motion: reduce` removes that movement. Do not rely on glow as a default action treatment; contrast, shape and a clear label establish priority.

## Components

| Piece                | Rule                                                                                                                                                                              |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons              | `min-h-11` (44px). Primary uses `--button-fill` and `--primary-foreground`. Focus is a 2px `--ring` with 2px offset. Disabled is 50% opacity and not pointer-interactive.         |
| Inputs and textareas | `min-h-11`, 16px type, full width, `min-w-0`, consistent `rounded-xl` corners, no decorative shadow. Visible 2px focus ring. Placeholder uses `--muted-foreground`.                                                                          |
| Selects              | Trigger matches the input height and type size. Menu items retain a 44px minimum target.                                                                                                                                   |
| Cards                | Warm-white `--card` on the porcelain canvas, warm hairline border, restrained shadow, internal padding 20–24px. Product identity accents stay local to a small icon, badge or data cue; shared navigation, hero treatment and primary actions use the single SkyCo blue. One primary action per card. |
| Badges and alerts    | Status tones above, with a dedicated `success` semantic variant for positive outcomes. Product identity accents are secondary and must not compete with the SkyCo accent. Do not invent a "live" badge without a completed check. |
| Charts               | Plot existing provider points only. Container has a title, a source line, and an empty or unavailable state. No filled-in days.                                                   |
| Date pickers         | Chronos keeps UTC-noon parsing and the local calendar construction. Controls are 44px.                                                                                            |
| Empty                | Say what is missing and the one action that fills it.                                                                                                                             |
| Loading              | Name what is being asked for. No spinner that implies a live feed when the request has not started.                                                                               |
| Error                | Say the check failed and how to retry. Invalid form fields use the destructive border and focus treatment, with an announced field message. Do not show a previous number as if it were current.                                                                                       |
| Unavailable          | Say there is no usable value. This is distinct from planned (no route) and stale (old value, labelled).                                                                           |
| Icons                | Use the existing Lucide family consistently. Decorative icons are `aria-hidden`. A control with only an icon has an accessible name and a 44px target. |
| Forms                | Every field has a visible label. Checkbox and radio controls provide a 44px pointer target while keeping a compact visual indicator. Errors sit with their field, set `aria-invalid` and are referenced by `aria-describedby`. Support mail is `mailto:support@skyco.online` and is not sent until the visitor sends it from their mail app.         |

## Responsive layout

Design from the narrow phone layout outward. Use the shared page gutter and content measures rather than adding unrelated widths per page. Controls and primary touch targets remain at least 44px high; layouts must tolerate 320px screens, text zoom and long labels without horizontal scrolling. At tablet and desktop widths, use the additional space for balanced columns and breathing room rather than stretching the phone layout.

## Motion

`prefers-reduced-motion: reduce` turns off smooth scrolling, collapses animation, transition and scroll durations, and cancels the tool-card hover lift. New motion must stay inside that query. Motion is functional feedback, not decoration; no autoplay or parallax.

## Theme

The header control offers System, Light and Dark as a compact icon group. Each option is at least 44px and named for assistive technology. The header is a frosted surface (`backdrop-blur`) once the page scrolls. System removes `data-theme` and follows `prefers-color-scheme`, adding `.dark` only when the operating system is dark so chart series and the dark token block agree. Light sets `data-theme="light"` and removes `.dark`. Dark sets `data-theme="dark"` and adds `.dark`.

A blocking script in the document head reads `skyco.theme` before the stylesheet paints. The stored value is `system`, `light` or `dark`. Blocked storage leaves the page on System for that visit. The Privacy page names that key. Chart containers use `--chart-*`. `ChartStyle` emits the dark series for `.dark`, `data-theme="dark"`, and `prefers-color-scheme: dark` unless the page sets `data-theme="light"`.
