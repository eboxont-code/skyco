# ADR-0001: Keep the SkyCo website canonical and treat Android as a separate client

- **Status:** Accepted
- **Scope:** Product boundary for the website and future Android app.
- **Website:** Vite, TanStack Start, React, TypeScript and Tailwind.
- **Canonical host:** `https://skyco.online`.

## Current published tools

| Tool          | Canonical route |
| ------------- | --------------- |
| Chronos       | `/chronos`      |
| Grocery Packs | `/grocery`      |
| Float         | `/float`        |

The website remains the main experience. The phone layout must be designed first, then expanded for tablets and desktop. The native Android client is separate and must never replace web routes with a WebView-only shell.

## Decision

1. Keep the existing website independently useful and canonical.
2. Build one native Flutter Android application only when the source scaffold is ready for real implementation and testing.
3. Organise any future app code around the three current tools and a shared app shell.
4. Keep product state isolated by feature. Do not combine private records into a central account model.
5. Keep the first mobile platform scope Android and Windows-buildable. Do not make a Mac a release dependency.
6. Share only verified product rules and test fixtures. Do not invent server APIs for browser-local tools.
7. Preserve the privacy baseline: no compulsory account, bank or broker connection, transaction execution, advertising or automatic cloud sync.

## Data boundaries

| Tool          | Initial approach                                                                                                                  |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Chronos       | Local calculation, after cross-runtime output is verified.                                                                        |
| Grocery Packs | Bundled sample lists and local list state; graceful behaviour if storage is unavailable.                                          |
| Float         | Local-first planning; guest persistence only after explicit choice. Sharing must disclose that URL-safe Base64 is not encryption. |

## Consequences

- Web accessibility, responsive behaviour, metadata, privacy disclosures and independent route availability remain release requirements.
- Android work stays isolated under `apps/skyco_app/`.
- A source scaffold is not a compiled, tested or released application.
- Persistence, backup, encryption and cross-device sync require separate review before implementation.
- App links and store metadata must be validated before publication.

## Acceptance

- [ ] Website tools remain independently usable.
- [ ] Phone UX is the first-class layout; tablet and desktop are deliberately composed.
- [ ] Any native app has three independently testable feature modules.
- [ ] Windows can build and test the Android application.
- [ ] Local-first and privacy boundaries are implemented and tested before release.
