# Optional accounts and sustainability

This is a design note, not a shipped login. The three published tools stay usable without an account. Do not add a sign-up wall, forced session or non-functional sign-in control.

## What stays true

- Open the tool, do the job, leave.
- No ads, sponsored content or affiliate placements beside results.
- No paywall on a calendar reading, grocery list or Float spendable figure.
- Browser storage is used only for features that need it and must fail gracefully.
- A future account is opt-in, justified by a real cross-device need and documented in Privacy before it stores anything.

## Current browser-local behaviour

| Tool          | Today                                                                                           | What must keep working without an account |
| ------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Chronos       | Selected date can appear in the URL; comparison and date-of-birth inputs remain in page memory. | Calendar reading and navigation.          |
| Grocery Packs | Checked items and household size may be stored in this browser.                                 | The sample list for the current visit.    |
| Float         | Planner entries remain in page memory until an explicit guest-mode action stores them locally.  | Sample planning and in-page editing.      |
| Theme         | `skyco.theme` stores the selected display preference in this browser.                           | System, Light and Dark for this device.   |

## When an account might be justified

Only consider an account if people explicitly need the same saved tool data on a second device and browser-local storage cannot meet that need. Each product must own its own record types. Do not create a general profile store or shared cross-product data model.

Before implementation, define consent, data exported, deletion, encryption, retention, recovery and failure behaviour. Local use must continue when sign-in or sync fails. No route should redirect to sign-in or block the primary task.

## Soft sustainability

Any future voluntary contribution must be clearly optional and must not unlock or degrade existing free tool functionality. Do not add ads, partner-preferred results, fabricated donor counts or urgency patterns.

## Not built

No authentication screen, visitor session, account table, cloud sync or payment provider is selected or implemented by this design note.
