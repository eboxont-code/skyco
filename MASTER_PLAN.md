# SKYCO.ONLINE — FINAL MASTER PLAN

**Authority:** This is the single active master plan and source of truth for SkyCo.Online. It contains exactly nine stages: P1–P9. All brand, website, product-presentation, discovery, experience, measurement and release work must follow this direction. Supporting technical documents may provide implementation detail only where they do not conflict with this plan.

**Supersedes:** The previous roadmap, previous master plan, brand-expansion plan and the duplicate experience-upgrade roadmap are obsolete and are removed from the active repository. They must not be recreated as competing plans or task lists.

**Planning and delivery status:** This document establishes direction and acceptance requirements; it is not, by itself, evidence of implementation or release. P1 is closed. P2 is complete and merged in PR #40 (main commit `7b6dd102`) with production and acceptance verification recorded. P3 is implemented, merged in PR #41 (main commit `c145b6203f8f0371433c23140d95e514b632b7c6`) and deployed through Vercel production deployment `dpl_AcXC71RezeUzsMVhxg62gEkUb8jS`, which reached READY with `skyco.online` and `www.skyco.online` assigned. Post-merge GitHub CI and Flutter checks passed. Preview browser QA and route smoke-test evidence are recorded in PR #41; a public crawler recheck returned a pre-release snapshot, so no fresh production HTML assertion is made here. P4 is in progress; PR #45 remains open for review and the three-product interaction matrix is incomplete. P5–P9 remain planned. A stage is complete only when its work and evidence have been checked.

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

**Verified progress (21 December 2026):** The first shared-page clarity defect is fixed and released. PR #44 renders the route-provided `intro` and `headline` in the shared product hero and adds a regression test. It was squash-merged to `main` as `64efe9e65ab0ad410b8abd3cd8553028a94ad669`. Both post-merge GitHub Actions workflows completed successfully: CI run [50556516481](https://github.com/eboxont-code/skyco/actions/runs/50556516481) and Flutter source checks run [50556516563](https://github.com/eboxont-code/skyco/actions/runs/50556516563). Vercel production deployment [dpl_6qpytTc6QPnaRHu3DSSbjPD9fKs8](https://vercel.com/boxont/skyco/6qpytTc6QPnaRHu3DSSbjPD9fKs8) is READY for this exact commit. This verifies the shared intro/headline code is built and deployed; it does not close P4.

**Next P4 work:** Complete evidence-based first-use and interaction review of Chronos, Grocery Packs and Float on the current production build. Verify that each product's route-specific purpose copy is visible, the genuine tool is usable, the primary action reaches the tool, and phone/tablet/desktop layouts and relevant empty/error states remain clear. Inspect product-directory data and related-product navigation against the three-product registry. Record any cross-page retired-product references separately without starting P5 work. Do not close P4 until all three product experiences meet the acceptance criteria below.

**Verification update (22 December 2026):** PR #45's own pull-request CI run [50685580064](https://github.com/eboxont-code/skyco/actions/runs/50685580064) and Flutter source-check run [50685579990](https://github.com/eboxont-code/skyco/actions/runs/50685579990) both completed successfully. PR #45 remains open and has no submitted review; it has not been merged. The current `src/lib/projects.ts` registry contains only the three intended live routes (`/chronos`, `/grocery`, `/float`) plus planned Daily Notes, and `src/lib/project-discovery.server.ts` resolves from that registry. Public crawler snapshots retrieved on 22 December show the current Chronos and Grocery introductions, but also show retired CurrenSee/My Finance Friend links in Chronos/Float related-product areas. Because those public snapshots are not a live interactive browser session and the current source registry cannot produce those retired links, treat this as a production/source discrepancy requiring a fresh deployment-level inspection, not as proof that the current source needs a registry change. No production data or settings were changed. The product first-use acceptance review remains incomplete.

**Production interaction update (27 December 2026, UTC+10):** Read-only Vercel fetches returned the live homepage and Chronos, Grocery Packs and Float route HTML with HTTP 200 on the production deployment for main commit `64efe9e65ab0ad410b8abd3cd8553028a94ad669`. Browser checks on production confirmed Chronos date navigation updates its date and URL, and copying the date link reports success. The browser’s initial Chronos date was 26 December while the local system date was 27 December; **Today** also returned 26 December. This reproduces the UTC/local-day defect that PR #45 addresses; that fix is not live yet. Grocery Packs switched between both sample lists, changed quantities for four people, and retained a test checkbox across reload; the test check was reset afterwards. Float switched between week and month views (the sample showed $620 left for the week and $0 for December) and returned to its default week; copying the sample summary reported success. No guest mode, waitlist, or production database was used. These spot checks verify working production interactions but do not replace the full responsive, keyboard, storage-failure, share/print, and empty/error acceptance matrix.

**Preview gate update (27 December 2026):** Vercel’s authenticated fetch returned HTTP 200 for PR #45’s Chronos preview HTML. Direct browser navigation to the same preview redirected to Vercel sign-in, so client-side interaction and viewport checks on the PR preview remain blocked by its SSO access gate. No sign-in or protection workaround was attempted. GitHub’s current PR-head checks are passing for ESLint, TypeScript tests, production build, Flutter analyze/test and Vercel preview feedback; Supabase Preview is skipped because this branch has no Supabase preview association. PR #45 has no submitted review. Production remains on main commit `64efe9e65ab0ad410b8abd3cd8553028a94ad669`.

**Next P4 step:** Obtain the required review and an approved way to open the PR preview in a browser, then finish the three-product responsive and interaction matrix against the PR head. Fix any findings and update this section with new evidence before considering P4 complete or moving to P5.


**Objective:** Bring Chronos, Grocery Packs and Float under the SkyCo design language while protecting the usefulness and functionality that already exist.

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

---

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


**Verification update (23 December 2026):** Rechecked PR #45 at head `b03e37a6243238d0708e565c639f293d108b83b3`. Its current GitHub check-runs are all completed successfully: Vercel Preview Comments, ESLint, TypeScript unit tests, production build and Flutter analyze/test; the commit status is success. PR #45 remains open with no submitted review, so it has not been merged. A fresh direct public-page inspection on 23 December shows Chronos and Float related-product sections link only to the other current tools (Chronos: Grocery Packs and Float; Float: Chronos and Grocery Packs). The earlier retired-product references were present in a stale public status-page snapshot last updated 13 November 2026, not in the freshly retrieved product-page content. Therefore the earlier finding is refined: it is evidence of stale indexed/status content, not a confirmed current related-product rendering defect. No source-registry or production-data change is justified by that evidence. The status page's stale five-of-seven product description remains a public-content consistency item for P5 and is not pulled into P4. P4 remains open because interactive first-use acceptance across all three products has not yet been fully demonstrated by this content inspection.


**Verification update (23 December 2026 — production route and first-use content pass):** Direct public retrieval of the three production product routes returned rendered page content for all three: [Chronos](https://skyco.online/chronos), [Grocery Packs](https://skyco.online/grocery) and [Float](https://skyco.online/float). The live Chronos page exposes the date input, Today, Share this date, Copy link and Copy readings actions, seven calendar readings, and the lunar/regional-date limitations. Grocery Packs exposes the sample pack, household-size control, 15 grouped sample items, per-item checkboxes, checked-item count and storage-blocked fallback disclosure; its source also provides copy/share/print and reset controls. Float exposes sample figures with a clear “not saved” state, week/fortnight/month period controls, the spendable result and income/bills/BNPL breakdown, editable entry sections, and an explicit guest-mode opt-in; its share flow explains that Base64 links are readable and not encrypted. The shared ProductPage source renders the route-specific intro/headline and a primary “Use [product]” anchor targeting the live experience section. Related-product navigation on each of the three pages points only to the other two current products. The published Vercel production deployment is READY for exact main commit `64efe9e65ab0ad410b8abd3cd8553028a94ad669` (deployment `dpl_6qpytTc6QPnaRHu3DSSbjPD9fKs8`); both post-merge CI and Flutter checks for that commit succeeded. This is a server-rendered/public-content and source review, not a browser interaction test: the controls were not clicked, persistence/share/print behaviour was not exercised, and phone/tablet/desktop visual breakpoints and empty/error states were not tested in an interactive browser. No product code, production data, settings, or deployment configuration changed. P4 remains open. **Exact next step:** perform interactive first-use tests for Chronos, Grocery Packs and Float on the production or an equivalent accessible preview, including primary actions, state changes, storage consent/fallback, copy/share/print, keyboard use and responsive layouts; fix any confirmed defect within P4 and record test evidence before considering P4 complete.


**Verification update (27 December 2026 — P4 Chronos local-day correction):** A focused first-use source audit identified a date-boundary defect in Chronos: its default date and **Today** action used `new Date().toISOString().slice(0, 10)`, which always selects the UTC date rather than the viewer's local civil date. At the start of 27 December in Brisbane, for example, UTC was still on 26 December, so a visitor could be shown yesterday as “today”. The correction now formats the date in the browser's resolved time zone, applies it after hydration when no shared date was supplied, and defers URL synchronisation until that local date is established; explicit `?date=` links remain authoritative. Regression tests cover the Brisbane UTC-boundary case, a year rollover and zero-padded date output. This is limited to date selection; calendar conversion calculations and other products' state/storage rules are unchanged. The source change and tests are on this P4 review branch. The new checks are pending; no pass is claimed yet. P4 remains open because interactive verification of all three tools (including storage fallback/consent, copy/share/print, keyboard and responsive states) is still required. **Exact next step after this correction passes CI:** run that remaining three-product first-use interaction matrix on an accessible preview and record evidence before P4 can close.


**CI follow-up (27 December 2026):** The first automated run for the Chronos correction completed the TypeScript unit-test job and production-build job successfully. ESLint failed on one Prettier-only line-wrap issue in the new date helper; the helper formatting has now been corrected without changing behaviour. The updated branch is awaiting a fresh ESLint/build/test run, so P4 remains open and no all-green claim is made.


**CI and deployment verification update (27 December 2026):** The first ESLint run correctly caught a single Prettier line-wrap issue in the new helper; that formatting was corrected in commit `fe292c6d8a5f0ff56512aea4580c627905e07db4`. All five required pull-request checks for that updated code commit then completed successfully: Vercel Preview Comments, ESLint, TypeScript unit tests, production build, and Flutter analyze/test. The GitHub Actions workflow used the repository-pinned Bun 1.3.14 and the frozen lockfile install completed before lint, test and build. The verified preview deployment is [`dpl_7rSCHt8JWUhSwDMaPBJycTG2BRjk`](https://vercel.com/mainskyco-7132/skyco/7rSCHt8JWUhSwDMaPBJycTG2BRjk), state READY, for the exact commit above; it is a preview deployment (`target: null`), not production. Main remains at `64efe9e65ab0ad410b8abd3cd8553028a94ad669`; production deployment [`dpl_6qpytTc6QPnaRHu3DSSbjPD9fKs8`](https://vercel.com/boxont/skyco/6qpytTc6QPnaRHu3DSSbjPD9fKs8) remains READY with `skyco.online` and `www.skyco.online` assigned. PR #45 remains open, unmerged and without a submitted review. The Chronos correction is therefore verified in preview but is not live in production.

**Interactive QA blocker (27 December 2026):** The public product pages could be inspected as rendered content, and source/test review is complete for this correction, but this run could not execute the required click-through matrix. Headless browser navigation to the public Chronos route was blocked by the execution environment (`ERR_BLOCKED_BY_ADMINISTRATOR`); the Vercel preview is protected by project SSO and was not accessible through public page retrieval. A paid Vercel desktop/sandbox and a temporary public preview-share link were deliberately not used. This is an access/tooling blocker, not evidence that the remaining product interactions pass or fail. No production database, production settings, secrets, DNS, billing, deployment configuration or data were changed.

**Exact next P4 step:** With an authorised interactive browser session, test Chronos (local Today, date selection, invalid-date recovery, seven readings, copy/share and keyboard operation), Grocery Packs (pack/household selection, checkbox state/count, storage-available and storage-blocked operation, reset, copy/share/print), and Float (period selection, entry add/edit/delete, explicit guest opt-in/restore/clear, share confirmation and cancellation, copy/print). Repeat at the required phone/tablet/desktop widths, record evidence, and fix only confirmed P4 defects. Keep P4 open and do not merge/release this correction until that evidence and the required review are present.

**Production confirmation and Vercel access reconciliation (27 December 2026):** A fresh public retrieval of [the Chronos production route](https://skyco.online/chronos) shows the server-rendered selection and readings still on **Saturday, 26 December 2026**, while the Brisbane local calendar day at this check is **Sunday, 27 December 2026**. This directly reproduces the UTC/local-day discrepancy on production and confirms the PR #45 correction is not yet live. The public Grocery Packs and Float routes also return their expected product explanations and controls in server-rendered content; this is content evidence only, not proof that their controls or responsive states work interactively. No production code, data or settings were changed.

The currently connected Main.Skyco Vercel account returns a project named `skyco` with ID `prj_Zgfo8eL0abtuvxeZhP4CZI4A5lBU`; its latest READY production deployment is for main commit `64efe9e65ab0ad410b8abd3cd8553028a94ad669`, and the project response lists only Vercel-hosted aliases, not `skyco.online` or `www.skyco.online`. The project-level domain listing for this account is empty. The Vercel bot comment on PR #45 identifies a different project ID (`prj_CrMEll4wiFdvdcKKjkfUgUWXnAHr`) for the preview, which the current connected account cannot retrieve. The primary/older Vercel connection exposes no matching SkyCo project or domains either. This does not establish where the custom domains are currently attached; it establishes that the Vercel access available in this run cannot independently verify the custom-domain association or retrieve the PR preview. No domain, project, SSO or deployment setting was altered.

**P4 status remains open:** The five required GitHub PR checks at head `4d766172ea5dd2c705fc8ea348d11aa8f1ac97e6` are all completed successfully (Vercel Preview Comments, ESLint, TypeScript unit tests, production build, Flutter analyze/test), and the combined commit status is success. PR #45 remains open, unmerged and without a submitted review. These checks verify the branch build and automated tests; they do not replace the outstanding interactive first-use matrix. The browser connector had no originating interactive browser context in this run, and the preview remains unavailable through the current account/SSO access. The exact P4 acceptance work is therefore still blocked on authorised interactive browser access and a review: exercise Chronos date/Today/invalid-date/readings/copy/share/keyboard; Grocery Packs selection/checklist/storage fallback/reset/copy/share/print; and Float period/entry/guest consent-restore-clear/share/copy/print, at phone/tablet/desktop sizes. Fix only confirmed P4 defects, record evidence, and keep this PR unmerged until the interaction matrix and required review are complete.

**Chronos route-history correction (27 December 2026):** Further source review within the same P4 unit found that the local-day fix still treated `initialDate` as mount-time input only. When browser Back/Forward changed the validated `?date=` route search without remounting the page, the selected date state could remain on the previous reading. The route-date effect now reruns whenever `initialDate` changes, applies an explicit route date, and returns to the viewer-local civil day when navigation removes the date parameter. A regression test asserts that the effect tracks the route prop and applies the correct date fallback. This is a focused Chronos navigation correction; it does not change calendar conversions or product data handling. The updated source and tests are on the current P4 review branch. Fresh checks are still queued/in progress, so no new pass is claimed yet. The fix remains preview-only and must pass fresh checks, interactive QA, and the required review before any release.

**Three-product route-state correction (27 December 2026):** The same source audit found a broader first-use/navigation gap: Grocery Packs and Float, like Chronos, used route query parameters only as initial component state. Browser navigation that changed `?pack=` or `?d=` without remounting could leave the previously selected pack or figures on screen. Grocery Packs now reconciles its selected pack whenever the validated route parameter changes, falling back to the default pack when the parameter is removed or invalid. Float now applies each valid shared payload when `?d=` changes; when the share parameter is removed it restores locally saved guest data if available, otherwise returns to the sample, and it does not keep the shared payload as guest data. Invalid share payloads fall back to the sample. Focused regression checks were added for both route effects, alongside the Chronos Back/Forward route-date assertion. These are same-unit P4 corrections only; no product calculations, persistence schemas, database data or production settings were changed. The current P4 branch includes these changes and updated tests; fresh lint, unit, build and deployment checks are still running/queued and are not claimed as passing here. P4 remains open pending those results, the three-product interactive matrix at phone/tablet/desktop widths, and the required PR review.

**P4 route-state regression checks — verified (27 December 2026):** The new route-state fixes are in place for all three tools. The first fresh CI attempt caught two test-only issues: a Grocery source-inspection assertion called a string method on the TypeScript source-file object, and Prettier required the Float route-test regular expression on one line. Both were corrected; no production logic was relaxed or checks bypassed. At code head `64f326479f68bc834f95cb8ef465dbe5ef0c509c`, the five required checks all completed successfully: Vercel Preview Comments, ESLint, TypeScript unit tests, production build, and Flutter analyze/test. The combined GitHub commit status is success, and Vercel reports the matching branch preview READY. This is automated verification of the current branch, not interactive first-use verification: the preview remains behind project SSO and was not accessible to an interactive browser in this run. PR #45 remains open and unmerged without a submitted review. Production remains at main commit `64efe9e65ab0ad410b8abd3cd8553028a94ad669`; the Chronos date issue and route-navigation corrections are not live. **P4 remains open.** Exact remaining acceptance: complete the three-product browser interaction and responsive matrix on an authorised preview/browser session, record real interaction evidence, resolve only confirmed issues, then obtain the required review before merge/release.
