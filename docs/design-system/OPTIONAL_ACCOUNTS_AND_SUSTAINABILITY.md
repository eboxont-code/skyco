# Optional accounts and soft sustainability

This is a design note, not a shipped login. The five published tools stay usable with no account. Do not add a sign-up wall, a forced session, or a broken sign-in button.

Recorded 13 December 2026.

## What stays true

- Open the tool, do the job, leave.
- No competing ads. No sponsored rate, no affiliate block beside a figure.
- No paywall on conversion, calendar reading, trade preview, a grocery list, or the Float weekly figure.
- Browser storage remains the default for anything that is saved today.
- A future account is opt-in, named as such, and documented in Privacy before it stores anything.

## The only jobs an account could earn

An account is justified only when the same person needs the same data on a second device, and browser storage cannot do that.

| Candidate | Today | Why an account would exist | What must keep working with no account |
| --- | --- | --- | --- |
| CurrenSee favourites, default pair, saved conversion snapshots | This browser, local storage | The same saved pairs on a phone and a laptop | Conversion, including when storage is blocked |
| Grocery checked items and household size | This browser, per pack | The same ticked list on a second device | The sample list for this visit |
| Float guest entries | This browser, after an explicit guest action | The same pay and bills on a second device | The sample plan and page-memory edits |
| Theme | `skyco.theme` in this browser | Not a candidate. A theme is not worth an account | System, Light and Dark on this device |

Chronos comparison and date of birth, and My Finance Friend previews, stay in page memory. They are not sync candidates.

Out of scope: bank linking, broker linking, card storage, cloud backup of a Float share link, and any inbox that is not `support@skyco.online`.

## Scaffold, if it is ever built

1. A person chooses "Save on another device" from inside the tool that holds the data. The rest of the site does not ask.
2. The choice explains what will leave the browser, in the same words Privacy will use.
3. The account stores only the records for that tool. It does not gain a profile feed, a social graph, or a required display name.
4. Sign-out and delete are on the same screen as sign-in. Delete removes the server rows. Local data stays until the person clears it in the tool.
5. The tool reads local data first. If the account request fails, the local tool still works and says the sync did not happen.
6. No route redirects to a login page. No modal blocks the primary action.

Until those six points are implemented and tested, the interface must not show a sign-in control.

## Soft sustainability

The tools are free. The cost of running them is hosting, rate requests, and the founder's time. Money, if it is ever asked for, has to be optional and quiet.

Allowed later, only with a page that states the price and what it does not unlock:

- A voluntary "cover the hosting" amount, with no badge, no feature flag, and no change to the five tools.
- A paid extra that is a new job, not a lock on an existing one. Example: a downloadable archive of your own saved conversions. The on-page converter stays free.
- A support address that stays free. `support@skyco.online` does not become a paid queue.

Not allowed:

- Ads, sponsored pairs, or a rate that prefers a partner.
- A trial that expires the converter, the calendars, the parser, the lists, or Float.
- Dark patterns that ask for an account after the result is on screen.
- Invented donor counts, user counts, or "trusted by" claims.

If a payment provider is added, Privacy and Security have to name it, the fields it receives, and the fact that the five tools still work if the person never pays. That provider is not chosen here.

## What this change did not build

No auth screen, no session cookie for visitors, no new database table, and no change to the Float waitlist. The waitlist remains a separate, optional email row for a form that already exists. It is not an account.
