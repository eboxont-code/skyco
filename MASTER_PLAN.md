# SKYCO.ONLINE — FINAL MASTER PLAN

**Authority:** This is the single active master plan and source of truth for SkyCo.Online. It contains exactly nine stages: P1–P9. All brand, website, product-presentation, discovery, experience, measurement and release work must follow this direction. Supporting technical documents may provide implementation detail only where they do not conflict with this plan.

**Supersedes:** The previous roadmap, previous master plan, brand-expansion plan and the duplicate experience-upgrade roadmap are obsolete and are removed from the active repository. They must not be recreated as competing plans or task lists.

**Planning and delivery status:** This document establishes direction and acceptance requirements; it is not, by itself, evidence of implementation or release. P1 is closed. P2 is complete and merged in PR #40 (main commit `7b6dd102`) with production and acceptance verification recorded. P3 is implemented, merged in PR #41 (main commit `c145b6203f8f0371433c23140d95e514b632b7c6`) and deployed through Vercel production deployment `dpl_AcXC71RezeUzsMVhxg62gEkUb8jS`, which reached READY with `skyco.online` and `www.skyco.online` assigned. Post-merge GitHub CI and Flutter checks passed. Preview browser QA and route smoke-test evidence are recorded in PR #41; a public crawler recheck returned a pre-release snapshot, so no fresh production HTML assertion is made here. P4 is in progress; its current work is tracked in PR #45 and its product-interaction acceptance is not yet complete. P5–P9 remain planned. A stage is complete only when its work and evidence have been checked.

---

## Direction, scope and audit baseline

### The decision

Redesign SkyCo as a **premium independent software studio** and present its existing products under one deliberate brand identity and design system.

The direction is not to turn SkyCo into a generic SaaS template, nor to create three unrelated product redesigns. It is one coherent SkyCo experience: distinctive brand identity, editorial visual hierarchy, refined technology feel, excellent product presentation and consistent quality across the website and products.

The existing tagline **“As Above, So Below”** can remain and become part of the brand identity. The proposed positioning line **“Thoughtful software. Built for everyday life.”** is the lead direction from the supplied audit. Other wording options in the audit are creative alternatives, not automatically approved final copy.

### Current product scope

The current published product presentation is limited to the three tools identified in the supplied audit:

| Product | Purpose |
|---|---|
| **Chronos** | Read and compare a date across seven calendar systems. |
| **Grocery Packs** | Create and use structured, practical grocery shopping lists. |
| **Float** | Understand available spending after income, bills and instalments. |

Only products that are actually published in the product registry and have working routes may be represented as live. Daily Notes was described as planned in the audit; it must not be presented as a published product unless its actual status changes and is verified. Do not add new products, divisions or business lines through this plan.

### Supplied live-site audit — 19 December 2026

The supplied inspection rated the current premium brand presentation at approximately **1.5–3/10**. The individual ratings below are subjective judgements from the inspectable content and page structure, not measured CSS or a pixel-perfect visual assessment.

| Area | Supplied assessment |
|---|---:|
| Brand positioning | 3/10 |
| Homepage messaging | 3/10 |
| Product presentation | 3/10 |
| Content consistency | 3/10 |
| Trust information | 7/10 |
| Product functionality and substance | Better than the presentation |

The supplied audit recorded this existing homepage copy:

- “Everyday tools, together”
- “What do you need to get done?”
- “Three simple tools for dates, shopping and staying on top of your spending.”

It found a three-product presentation and noted Daily Notes as planned. It also identified useful product substance: Chronos supports seven calendar systems, Grocery Packs provides structured shopping lists, and Float calculates available spending after income, bills and instalments.

The audit identified important presentation and consistency problems:

- Product cards do not demonstrate enough of the real product experience.
- The homepage reads more like a directory than a considered brand and product narrative.
- Information about free access, no account and browser storage is repeated without enough editorial purpose.
- Support still contains detailed references to CurrenSee and My Finance Friend, although they are not part of the current published lineup.
- An older indexed version describes five live products, which conflicts with the current three-product presentation.
- Public pages need to describe the same current product lineup and capabilities.

**Inspection limitation:** The supplied audit could inspect rendered pages and content but could not capture a reliable pixel-perfect browser screenshot. Treat its scores as subjective content, structure, UX and brand findings—not as measured CSS findings or proof of every visual defect. Recheck live endpoints and rendered behaviour during implementation rather than assuming an unverified technical issue.

### Compatible foundations retained from the older documents

Only general, compatible foundations carry forward: design for mobile usability and enhance deliberately for tablets and desktop; preserve each existing tool’s functionality; keep product, privacy and security claims truthful; use accessible interaction patterns; retain meaningful automated quality gates; and require evidence before reporting completion.

Older proposed Lifestyle and Community divisions, apparel plans, Android expansion decisions and their associated commercial checklists do not define this website redesign and are not part of this master plan. Existing product functionality and unrelated project assets are not to be deleted as part of planning-document cleanup.

---

## P1 — Establish the brand identity and positioning

**Objective:** Give SkyCo a clear, recognisable identity as a premium independent software studio before applying visual changes to individual pages.

### Direction

- Present SkyCo as a carefully built software studio, not simply a website containing several utilities.
- Build the identity around useful, thoughtful software and the idea of making everyday tasks simpler.
- Retain “As Above, So Below” as part of the brand identity rather than treating it as an unrelated slogan.
- Use “Thoughtful software. Built for everyday life.” as the lead positioning direction from the supplied audit, while treating final wording and copy variants as decisions to be approved rather than assuming every suggested line is final.
- Write SkyCo consistently and maintain a coherent description of the studio and its three current products.

### Work

- Establish the brand proposition, short description, tone of voice and messaging hierarchy.
- Define how the philosophy, product usefulness, privacy approach and independent-studio character work together.
- Make the distinction between the parent SkyCo identity and the individual product personalities clear.
- Define the audience-facing explanation of what SkyCo offers without relying on vague claims or unsupported superlatives.
- Make sure the brand can be recognised across the homepage, product pages, About, Support and trust pages.
- Treat the supplied audit’s alternative taglines and sample copy as options until the final wording is selected.

### Acceptance

A visitor can understand what SkyCo is, what makes its products useful and why the products belong together. The identity is consistent across public pages and does not depend on generic SaaS language or decoration.

---

## P2 — Create the premium design system

**Objective:** Establish one intentional design language that can be applied consistently across the website and all three products.

**Delivery status (20 December 2026):** Complete. PR #40 is squash-merged as `7b6dd102`; the shared design system and live product-page foundations are released to production. Responsive, keyboard, text-scale, reduced-motion and WCAG 2.2 A/AA evidence is recorded in the merged PR. This closes P2's reusable-system scope only; P3 homepage showroom work and P4 deeper product-specific refinement remain separate stages.

### Visual direction

The design system should combine:

- **Editorial minimalism:** clean typography, sophisticated layouts, deliberate whitespace and a confident hierarchy.
- **Refined technology:** deep tones, restrained accents and excellent interface detail.
- **Product-led presentation:** real application interfaces, carefully framed previews and consistent product storytelling.
- **Distinctive identity:** recognisable SkyCo branding rather than a downloaded template aesthetic.

### Design rules to define

| Element | Direction |
|---|---|
| Brand | SkyCo, consistently written |
| Typography | Premium modern sans-serif |
| Display typography | Large, confident headlines |
| Main surfaces | Warm white or sophisticated charcoal |
| Accent | One recognisable SkyCo colour |
| Secondary colours | Restrained slate and muted tones |
| Cards | Carefully aligned with subtle borders |
| Corners | Consistent and moderately rounded |
| Shadows | Very subtle and purposeful |
| Icons | One consistent icon family |
| Motion | Subtle and intentional |
| Layout | Structured grid and consistent spacing |

Premium design comes from controlling visual decisions, not adding more effects. Avoid five competing accent colours, excessive glass effects, unnecessary animation and inconsistent component styling.

### Work

- Define typography scale, colour tokens, spacing, grid, content widths, surfaces, cards, buttons, forms, badges, iconography and motion.
- Define shared interaction states: focus, selected, loading, empty, error, success and disabled.
- Establish reusable components and layout rules so that the three products look related without becoming identical.
- Make the first useful experience work on a phone. Progressively enhance tablet and desktop layouts with deliberate use of space; do not simply stretch a narrow mobile column.
- Define touch, keyboard, contrast, zoom, text-scaling and reduced-motion requirements as part of the system.
- Review the existing design-system documentation and tokens as implementation inputs, not as automatically approved final styling. Retain or change existing decisions according to the new brand direction and verified accessibility.
- Ensure real product screenshots and previews use consistent framing and do not misrepresent the interface.

### Acceptance

A documented, reusable system governs the header, navigation, typography, colour, spacing, cards, buttons, icons, motion and responsive layouts. Chronos, Grocery Packs and Float visibly belong to one SkyCo family while preserving their own product character.

---

## P3 — Rebuild the homepage as a premium product showroom

**Objective:** Turn the homepage from a directory of links into a carefully composed product showroom that communicates brand, value, product quality, trust and action.

**Delivery status (20 December 2026):** Implementation complete and squash-merged in PR #41 as `c145b6203f8f0371433c23140d95e514b632b7c6`. Post-merge GitHub CI passed ESLint, TypeScript unit tests and the production build; Flutter formatting, analysis, unit and widget tests also passed. PR #41 records browser QA across 320, 360, 390, 768, 1024 and 1440px, no horizontal overflow, working keyboard/pointer navigation and demos, reduced-motion behaviour, zero axe-core WCAG 2.0/2.1/2.2 A/AA violations, and seven preview routes returning HTTP 200. Vercel production deployment `dpl_AcXC71RezeUzsMVhxg62gEkUb8jS` is READY with both production domains assigned. The external public crawler returned a pre-release homepage snapshot during the release check; treat that as inconclusive cache evidence, not proof of the current production HTML.

### Proposed content direction

The supplied audit proposes the following as working homepage copy, subject to final copy approval:

**THOUGHTFUL SOFTWARE FOR EVERYDAY LIFE**

**Small tools. Clear answers. Better everyday experiences.**

A collection of carefully designed digital tools that make everyday tasks simpler. No unnecessary complexity. No account required.

**Free to use · No ads · No account**

**Explore the collection →**

The proposed header navigation is:

- SkyCo
- Products
- About
- Support

### Required homepage sequence

Build the page in this order:

| Order | Section | Purpose |
|---:|---|---|
| 1 | Premium header | Establish brand and navigation. |
| 2 | Hero | Communicate SkyCo’s value immediately. |
| 3 | Product showcase | Present the three current published products. |
| 4 | Featured product | Demonstrate a genuine working interface. |
| 5 | Why SkyCo | Explain the product philosophy and useful simplicity. |
| 6 | Privacy and trust | Establish confidence with accurate, specific information. |
| 7 | About the studio | Humanise the independent software studio. |
| 8 | FAQs | Answer real visitor questions without repeating the same claims unnecessarily. |
| 9 | Premium footer | Complete navigation and brand identity. |

### Product-showcase expectations

Use clear, consistent cards and product actions:

- **Chronos:** “Seven calendar systems, one clear view.”
- **Grocery Packs:** “Shopping lists, thoughtfully organised.”
- **Float:** “Understand what’s left after pay, bills and instalments.”

Each card should make the product’s purpose obvious and show a genuine interface preview or other accurate visual indication of what the user gets. Explain the problem it solves, demonstrate the value and use a deliberate, consistent action. The featured product section must show real product quality, not an invented interface or a decorative concept that suggests unavailable functionality.

### Acceptance

The homepage creates a clear narrative:

**Brand → Value → Product quality → Trust → Detail → Action.**

The three products are easy to discover, the product previews demonstrate genuine functionality, each section has a reason to exist, and the page feels like a premium product showroom rather than a long directory or a stack of repeated claims.

---

## P4 — Refine product pages and unify product presentation

**Objective:** Bring Chronos, Grocery Packs and Float under the SkyCo design language while protecting the usefulness and functionality that already exist.

**Delivery status (26 December 2026):** In progress. The first shared-page clarity fix is merged in PR #44 (`64efe9e65ab0ad410b8abd3cd8553028a94ad669`): Chronos, Grocery Packs and Float now render their route-specific purpose and explanation in the shared product hero. Bun 1.3.14 was installed in the user tool directory and `bun install --frozen-lockfile` completed successfully. In a clean LF checkout, `bun run lint` passed, `bun run test` passed with 159 passing, 1 skipped and 0 failing, and `bun run build` passed. Current direct production requests to `/chronos`, `/grocery` and `/float` each returned HTTP 200; rendered HTML contains each route's expected title, purpose statement and primary “Use” action. Browser verification on the live site exercised Chronos date navigation and URL sync (2024-02-29 to 2024-03-01), Grocery pack selection, household size four and item ticking (Sweet potatoes displayed quantity six and updated the 1-of-10 status), and Float's fortnight selection and explicit guest-mode action using sample data. Keyboard activation also worked for Chronos Today, Grocery Check all and Float's fortnight selector. Across 320, 390, 768, 1024 and 1440px viewports, each route's document scroll width matched its client width, with no horizontal overflow. Browser screenshot capture timed out, so visual balance is not claimed as verified. This is focused first-use evidence only; full product journeys, assistive-technology review, safe-area and landscape cases, and visual balance remain to be checked before P4 can close. The evidence update merged in PR #48; its GitHub ESLint, unit-test, production-build and Flutter checks passed, Vercel preview status succeeded, and Supabase Preview was skipped because preview branches are disabled.

**P4 source review (26 December 2026):** The Float data note described only a “weekly figure,” although the live planner supports week, fortnight and month periods. PR #49 corrected the note and added a regression test; it merged as `154483993fab3aaee00dce87217af082f65e7d60`. Production Vercel deployment `dpl_Ai54JJ7RbzVeXkKxtzWcCBb5esES` reached READY. A direct GET of `https://skyco.online/float` returned HTTP 200, included “amount for the selected week, fortnight or month,” and no longer contained the old “weekly figure” wording. Refreshed PR checks passed ESLint, TypeScript unit tests, production build, Flutter analyze/test, Vercel deployment and preview feedback; Supabase preview was skipped because the branch is not associated with a Supabase preview. P4 remains in progress for the deeper journeys, assistive-technology review, safe-area and landscape cases, and visual balance listed above.

### Shared requirements

Every product should have:

- A beautiful, genuine interface preview.
- A clear explanation of the problem it solves.
- A visual indication of what the user gets.
- A deliberate, consistent primary action.
- Clear descriptions of capabilities, limitations and relevant data behaviour.
- A coherent layout and interaction language shared with the other products.

### Product identity and presentation

- **Chronos:** explain the seven supported calendar systems and show a genuine date-reading or conversion experience.
- **Grocery Packs:** demonstrate the structured shopping-list experience and its practical organisation.
- **Float:** explain available spending after income, bills and instalments, and demonstrate the real planner experience accurately.

Give each product an individual personality within the common SkyCo system. Shared design should not force identical product interfaces where their tasks differ.

### Work

- Review each product’s first-use experience, hierarchy, navigation, controls, content and visual feedback.
- Make the primary action easy to understand and use.
- Present examples only when they reflect real supported product behaviour.
- Explain important limitations where users need them to make sense of results.
- Keep product descriptions, links, labels, previews and published status aligned with the actual product registry.
- Preserve existing product calculations, storage rules, data handling and other working functionality unless a separate, explicitly approved change is made.

### Acceptance

Visitors can understand each tool before opening it. All three pages feel like members of the same product family, each tool remains focused on its own job, and the redesign does not silently remove or weaken working functionality.

**P4 follow-up (26 December 2026):** Source review found Grocery Packs page and below-tool instructions still described only two- and four-person quantities, while the household selector supports 1, 2, 4 and 6. Route metadata, page copy and tool instructions now name all four choices; the page explains that 1 and 6 are scaled from the 2 and 4 person sample amounts. Focused test passed (6/6); full ESLint passed; full Bun suite passed (160 pass, 1 skip, 0 fail); production build passed from a clean LF worktree. PR #50 merged as `d9b1469d59ebdcfe09f4402345e3e8d1c58263f6`; its production Vercel deployment `dpl_2Z8jAHBhJUzhXswbA6rWkDPBDpor` reached READY. A direct GET of `https://skyco.online/grocery` returned HTTP 200 and contained the four-size copy and scaling note. Supabase preview was skipped because the repository's Supabase preview branch is not enabled.

---

**P4 production and branch reconciliation (27 December 2026, UTC+10):** The current `main` commit is `d0ddb8d09c336129f9f56a33a67818b32274da76`, and Vercel production deployment `dpl_AtdHo32ot6ZFmUnvMf1N7YqNsHcL` is `READY` for that exact commit. Vercel's project-domain records show both `skyco.online` and `www.skyco.online` verified on the `skyco` project; the apex redirects to `www`, and the external DNS configuration reports no Vercel misconfiguration. Authenticated read-only fetches of the canonical `www.skyco.online` homepage and `/chronos`, `/grocery`, and `/float` each returned HTTP 200 and current SkyCo product titles/descriptions. Those responses contained no retired CurrenSee or My Finance Friend references.

The production Chronos HTML still renders `#chronos-date` with `value="2026-12-26"` during the Brisbane local date of 27 December 2026. Current `main` source still initializes the date and its Today action using UTC ISO serialization. This confirms that the local-day defect remains live and that PR #45's correction is not yet in production. The PR helper uses the viewer's resolved IANA time zone and `Intl.DateTimeFormat.formatToParts`; a separate Node runtime check passed four boundary/format cases (Brisbane UTC-boundary, UTC same instant, Brisbane year rollover, and zero-padded UTC date). This isolated check is not a substitute for the repository's Bun suite.

PR #45's existing branch was four commits behind `main`. It has now been synced without rewriting history: merge commit `c2425916269ccf70c05f39611ba17357bac3e482` has current `main` as its first parent and the previous PR head as its second parent. A fresh comparison reports the branch is no longer behind and its code diff is limited to seven P4 implementation/test files. CI run 51995508312 (CI) is queued and Flutter run 51995508320 is in progress on this synced head; the prior head's successful checks are not being treated as checks for the new commit. No PR review is recorded. Browser access from this execution context is unavailable and preview SSO still prevents the required interactive PR-preview checks. Bun 1.3.14 is declared in `package.json`, but Bun is not installed in this execution runtime and network DNS blocks obtaining it, so the four required local Bun commands have not been run in this run. No production code, database, DNS, settings, secrets, or billing were changed. P4 remains on HOLD for the full three-product interaction, storage/consent, share/print, keyboard/assistive-technology, responsive/safe-area/landscape and visual-balance acceptance matrix, and for final review and current-head checks on PR #45.

**P4 current-head automated verification (27 December 2026, UTC+10):** The code-and-test head `bda9942afbfbec5892e028aed1210cdce53accfd` passed GitHub CI run [51996506636](https://github.com/SkyCo-Online/skyco/actions/runs/51996506636): Bun 1.3.14 setup, `bun install --frozen-lockfile`, ESLint, TypeScript unit tests and production build all succeeded. Flutter source-check run [51996506661](https://github.com/SkyCo-Online/skyco/actions/runs/51996506661) passed pinned Flutter setup, dependency resolution, Dart formatting, analysis and unit/widget tests. The code and regression additions in this PR include `src/lib/float-guest.test.ts` (guest-data round-trip/clear, blocked storage, malformed JSON and SSR), plus `FloatPlanner.test.ts` coverage that new guest persistence is wired only to the labelled explicit opt-in action and runs only while guest mode is enabled. A previous ESLint attempt identified one extra blank line in the new consent test; it was corrected in commit `bda9942afbfbec5892e028aed1210cdce53accfd`, and the complete CI run above is green. The Vercel preview for that exact head, deployment `dpl_9ozZfFQGUU5pfHFbPcyaJramxveG`, reached READY and its status check succeeded. GitHub compare of `main` against the PR branch reports 31 commits ahead, zero behind, with nine changed files (this master plan plus eight P4 implementation/test files). There is no submitted human review. Browser interaction/visual review remains blocked by the unavailable connected browser and preview SSO. Automated checks and source tests do not complete the three-product acceptance matrix or the user's three separate independent verification passes; PR #45 remains unmerged and P4 remains on HOLD.

## P5 — Make public content, trust and product information consistent

**Objective:** Remove the credibility gap created when different public pages describe different versions of SkyCo.

### Work

- Audit the homepage, Products, About, Support, FAQs, Status, Privacy, Security, Terms, Changelog and other public information pages.
- Align every public description with the actual three-product published lineup and real product capabilities.
- Remove obsolete CurrenSee and My Finance Friend FAQ material from Support and any other active public content where it no longer belongs.
- Find and correct stale references to older product counts, retired tools, old positioning and unsupported capabilities.
- Review indexed and crawlable pages that still describe five live products. Ensure obsolete descriptions no longer compete with the current product information and that any retired URL has a deliberate, verified search and route outcome.
- Keep information about free access, advertising, accounts, browser storage and privacy accurate to the implementation.
- Reduce repeated statements. Each section should provide distinct and useful information.
- Make About and trust content reinforce the independent-studio identity without adding unsupported claims.
- Keep FAQs direct and specific. Answers should match actual product behaviour and should not promise capabilities that have not been verified.
- Check internal links, navigation, product cards, page titles and structured content for consistency.

### Trust rules

- Do not invent testimonials, ratings, certifications, user numbers, uptime or security claims.
- Explain privacy and browser storage in plain language and only as the implementation supports.
- Do not imply that a published product route proves continuous uptime monitoring.
- Keep customer-facing statements consistent with the actual code and data flows.

### Acceptance

A visitor, search engine or answer engine encounters the same accurate description of SkyCo and its current products across all public pages. No active support content or indexed page promotes retired products as current.

---

## P6 — Strengthen SEO, AEO, GEO and AIO

**Objective:** Make SkyCo discoverable and understandable to search engines, answer engines and AI assistants without sacrificing usefulness or creating thin content.

These disciplines overlap. Conventional SEO remains the technical and content foundation; AEO, GEO and AIO extend the clarity and usefulness of the same information. No special schema, file or trick guarantees AI citations or rankings.

### SEO — Search Engine Optimisation

Help people find SkyCo through Google, Bing and other search engines.

| Area | Required improvement |
|---|---|
| Homepage title | Include actual tool categories. |
| Meta description | Explain the products and free access accurately. |
| H1 | Use one clear, descriptive primary heading. |
| Product pages | Give each product a distinct, useful search intent. |
| Internal links | Connect relevant guides and products naturally. |
| Image SEO | Use descriptive filenames and meaningful alt text. |
| Structured data | Use accurate Organization, WebSite and product descriptions. |
| Technical SEO | Verify canonicals, sitemap, robots, crawlability and indexability. |
| Performance | Improve loading and interaction responsiveness. |

The supplied audit's example metadata is a candidate, not automatically final copy:

- **Title:** “SkyCo | Free Calendar, Budget & Grocery Tools”
- **Meta description:** “Explore free everyday tools from SkyCo. Compare seven calendars, create practical grocery lists and plan weekly spending. No account or ads.”
- **Descriptive H1 option:** “Free tools for everyday dates, shopping and spending.”

The P3 brand-led hero wording and this descriptive SEO wording are both preserved as proposals. During implementation, choose one coherent visible H1 for the page and use supporting headings and metadata to communicate the product categories. Do not create competing H1s simply to retain every wording option.

Give each product its own search strategy:

- **Chronos:** date converter, Nepali calendar converter and seven calendar systems.
- **Grocery Packs:** grocery shopping lists, shopping list planner and family grocery lists.
- **Float:** weekly budget planner, money left after bills and spending planner.

Build additional landing pages only when there is genuinely useful, distinct content to support them.

### AEO — Answer Engine Optimisation

Make useful answers easy to find and extract.

- Use clear question headings and concise, direct answers.
- Put the answer immediately after each question, followed by useful detail.
- Explain each product's purpose, supported functionality, limitations, account requirements and relevant data behaviour.
- For Chronos, address questions such as what Chronos is, which calendar systems it supports, how Nepali Bikram Sambat conversion works, whether an account is required and where calculations take place.
- Keep visible FAQ answers and any FAQ structured data identical in meaning and wording.

### GEO — Generative Engine Optimisation

Increase the usefulness and citeability of SkyCo's own information for AI-generated answers.

- Publish original explanations of how each product actually works.
- Identify SkyCo and its products clearly and consistently.
- Explain calculations, limitations and data sources accurately.
- Keep product descriptions consistent across pages and public references.
- Publish genuine product improvements with dates when they occur.
- Create useful, independently referenceable explanations rather than generic content written only to attract search traffic.
- For example, explain precisely how Chronos handles the Gregorian, Nepali, Hijri, Hebrew, Chinese, Persian and Indian Saka calendars rather than publishing a generic calendar-conversion article.

### AIO — AI Optimisation

Make SkyCo understandable and usable by AI assistants and browser agents.

- Use accessible, semantic HTML and a clear heading hierarchy.
- Give interactive controls useful labels and descriptions.
- Keep product links crawlable.
- Provide textual explanations alongside visual interfaces.
- Keep structured information accurate and consistent with visible content.
- Do not hide all useful information inside JavaScript interfaces or images.

### Guardrails

- Do not generate hundreds of low-value or automatically templated SEO pages.
- Do not use keyword stuffing or hidden keyword blocks.
- Do not claim a special schema guarantees AI citations.
- Do not spend time treating llms.txt as a magic ranking solution; it is not a substitute for useful content, crawlability or conventional SEO.
- Do not mark an endpoint as broken unless it has been directly checked.

### Acceptance

Every indexable page has useful, accurate content, suitable metadata and a deliberate search purpose. Search and answer-engine information matches the visible product experience and does not describe unlaunched or retired products as live.

---

## P7 — Improve UX, accessibility and time to value

**Objective:** Make every journey clear, fast to understand and comfortable to use while retaining SkyCo's focused, low-friction product philosophy.

### UX requirements

1. **Immediate clarity:** visitors understand what each tool does without reading an entire page.
2. **Time to value:** visitors can see an example result or useful starting point before committing to a long exploration.
3. **Consistent interfaces:** Chronos, Grocery Packs and Float share a coherent design language while keeping their own product character.
4. **Mobile quality:** controls, navigation, cards, typography and layouts work naturally on phones; tablet and desktop layouts are deliberately composed.
5. **Accessibility:** the interface works for keyboard users and people using assistive technologies, text scaling and reduced motion.

### Work

- Review the full journey from homepage arrival to product selection, first interaction and task completion.
- Make labels, actions and feedback obvious.
- Keep forms, inputs, navigation and interactive controls touch-friendly and readable.
- Provide clear empty, loading, error, unavailable and success states where relevant.
- Use semantic headings, landmarks, visible labels, keyboard navigation and visible focus.
- Check contrast, accessible names, screen-reader announcements and reduced-motion behaviour.
- Preserve browser zoom and system text scaling.
- Verify that mobile navigation and page content do not overlap or hide important controls.
- Keep privacy and no-forced-account principles intact. Do not add registration friction merely to make the site resemble a conventional SaaS product.

### Acceptance

A visitor can move from discovery to a useful result without confusion. The experience is consistent, responsive and accessible, and no redesign decision makes an existing task harder to complete.

---

## P8 — Improve conversion through completed tasks, not forced signups

**Objective:** Improve meaningful product use and return behaviour without undermining the privacy-first proposition.

SkyCo does not need to force registration. Its strongest proposition is that people can use the products immediately. The primary conversion is therefore a successfully completed task, not necessarily an account creation.

### Conversion journey

| Stage | Improvement |
|---|---|
| Arrival | Clear explanation of SkyCo. |
| Product discovery | Distinctive product cards and genuine previews. |
| Product selection | Direct, obvious call to action. |
| First interaction | Working example or sensible defaults. |
| Task completion | Clear results and useful actions. |
| Return visit | Remember useful preferences where appropriate and only as disclosed. |

### Measurement

Measure the following when an accurate, privacy-conscious measurement approach exists:

- Homepage-to-product click rate.
- Product interaction rate.
- Successful task completion.
- Copy, print and share usage.
- Return visits.
- Float waitlist conversions.

Use measurements to find friction and improve real outcomes. Do not optimise for registrations or clicks at the expense of task completion.

### Privacy guardrails

- Do not introduce invasive tracking simply to gather more measurements.
- Keep the privacy promise intact and disclose the analytics approach actually used.
- Do not collect more personal data than a defined feature needs.
- Keep the Float waitlist distinct from the planner and describe it accurately.
- Do not repurpose private user-entered product information for marketing or targeting.

### Acceptance

Conversion improvements are supported by real usage evidence and help people complete useful tasks. Measurement remains proportionate, transparent and consistent with SkyCo's privacy commitments.

---

## P9 — Meet performance, quality and release standards

**Objective:** Ensure the finished experience feels as good in use as it looks, and that no redesign is declared complete without verification.

### Performance targets

Use Google's good Core Web Vitals thresholds as targets:

| Metric | Target |
|---|---:|
| Largest Contentful Paint (LCP) | ≤ 2.5 seconds |
| Interaction to Next Paint (INP) | ≤ 200 ms |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |

Assess the 75th percentile separately for mobile and desktop. Do not claim these targets have passed without suitable field or lab evidence and a clear explanation of the measurement source.

### Verification

Test and record:

- Phone layouts, including narrow widths and safe-area behaviour.
- Android and iPhone browser behaviour where available.
- Tablet and desktop layouts.
- Portrait and landscape.
- Dark and light themes.
- Keyboard-only operation and visible focus.
- Screen-reader labels and announcements.
- Contrast, 200% text scaling and reduced motion.
- Primary product journeys and successful task completion.
- Broken routes and deliberate not-found behaviour.
- Images, fonts and other assets loading correctly.
- Rendered titles, descriptions, canonicals, social metadata and structured data.
- Sitemap, robots and actual indexability.
- Public page consistency and internal links.
- Real user performance after release where that data is available.

The supplied audit could not establish the live sitemap and robots.txt responses. Check these endpoints directly; do not assume they are broken or working without evidence.

### Engineering and release gates

- Run the repository's applicable lint, tests and production build.
- Use the committed package manager and lockfile.
- Do not weaken, skip or remove a failing check merely to obtain a green result.
- Review the deployed site at real phone, tablet and desktop breakpoints.
- Record CI results, preview URLs and testing evidence.
- Keep privacy, security, product and performance statements grounded in implementation.
- Preserve working product behaviour throughout the redesign.
- Do not describe a source scaffold as a compiled or released native application.
- Work through a focused branch and pull request; do not merge to production without the required authorisation.

### What not to do

Do not replace the current site with another weak design that simply contains more decoration. Avoid:

- Generic AI-generated SaaS templates.
- Excessive glassmorphism.
- Random gradients on every section.
- Huge empty hero sections.
- Unnecessary animations.
- Stock photographs unrelated to the actual products.
- Different button styles on every page.
- Too many fonts or competing colours.
- Fake testimonials, ratings or user counts.
- Hundreds of automatically generated SEO pages.
- Sacrificing loading speed or interaction quality for visual effects.

Premium is controlled, intentional and consistent. It is not complicated.

### Final acceptance

SkyCo is ready to call the redesign complete only when:

- The new brand identity and design system are consistently applied.
- The homepage works as a premium product showroom.
- Chronos, Grocery Packs and Float are presented consistently and retain their existing functionality.
- Public content describes the same current product lineup.
- SEO, AEO, GEO and AIO foundations are accurate and verified.
- The main journeys are usable, accessible and responsive.
- Conversion measurement respects privacy.
- Performance and release checks have real recorded evidence.
- No obsolete roadmap or competing master plan remains active.

---

## Final outcome

The intended result is:

**SkyCo.**  
**Thoughtful software. Built for everyday life.**

A carefully designed collection of digital tools that make everyday tasks simpler.

**Chronos · Grocery Packs · Float**

One common design language, with individual product personalities. A premium, product-led independent software studio—not three unrelated redesigns, not another homepage patch and not a generic SaaS template.

SkyCo should remain lightweight, fast, privacy-conscious and free to use wherever the existing product model supports that promise. Most importantly, the redesign must preserve existing product functionality.

**This P1–P9 document is the only active master plan.** Supporting design, SEO, testing, architecture and product documentation remain useful implementation references, but they are subordinate to this plan and must not create a competing roadmap, TODO list or direction.
