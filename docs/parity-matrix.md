# SkyCo web and future Android parity matrix

**Current source scope:** Chronos, Grocery Packs and Float. The Flutter directory is an early source scaffold; it has not been compiled, analysed or run on a device.

The website is the behaviour reference. The acceptance baseline is the exact fixture output, including labels, dates, ordering, nulls, empty states and errors. Do not substitute a successful build for feature parity.

## Chronos — `/chronos`

| Behaviour                      | Website baseline                                                                     | Future Android acceptance                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Seven calendar readings        | `src/lib/__fixtures__/chronos/readings.json`                                         | Match every reading, label and date for approved fixtures.                   |
| Leap and calendar boundaries   | Fixture set includes Gregorian, Hebrew, Persian, Nepali and Chinese year boundaries. | Match inputs and preserve UTC-noon date selection semantics.                 |
| Local timezone boundaries      | Fixture cases cover Kathmandu and Honolulu offsets.                                  | Verify results do not shift to an adjacent day on Android.                   |
| Navigation, comparison and age | Current browser controls and tests.                                                  | Add widget tests for date selection, comparison, age and empty/error states. |
| Observance                     | Bundled/browser data with a local authority caveat.                                  | Preserve the caveat; do not claim a calculated date is an official ruling.   |

## Grocery Packs — `/grocery`

| Behaviour                 | Website baseline                                                          | Future Android acceptance                                                    |
| ------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Packs and household sizes | `src/lib/__fixtures__/grocery/packs.json`                                 | Preserve pack content, section order and quantity strings.                   |
| Checked-item restore      | Fixtures cover valid, duplicate, unknown and malformed storage.           | Validate keys and pack ownership before restoring.                           |
| Migrations                | Current web format uses versioned per-pack records with legacy migration. | Implement tested, sequential migrations; do not silently discard valid data. |
| Storage unavailable       | List remains usable in page memory.                                       | Keep the current list usable when persistence fails.                         |
| Print/share               | Browser controls use local data.                                          | Verify print/share hand-off and cancellation on Android.                     |

## Float — `/float`

| Behaviour           | Website baseline                                                                  | Future Android acceptance                                                 |
| ------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Period calculations | `src/lib/__fixtures__/float/planning.json`                                        | Match week, fortnight and month boundaries, including month-end clamping. |
| Validation          | Fixtures cover empty, negative, malformed, non-finite and impossible-date values. | Keep invalid fields explicit; never silently coerce invalid input.        |
| Local records       | Guest mode is explicit; sample mode does not persist edits.                       | Preserve explicit opt-in and isolated local records.                      |
| Sharing             | `src/lib/float-share.test.ts` covers round trips and malformed payloads.          | Disclose included values before generation. Base64 is not encryption.     |
| Cancellation        | Share payloads are created only after confirmation.                               | Cancel/Escape must never create or copy a link.                           |

## Cross-cutting acceptance

- Keep each tool's state isolated.
- Keep the UI touch-first, with keyboard and screen-reader support where available.
- Use deterministic tests; no test should depend on live network data.
- Document local storage, sharing, retention and failure behaviour accurately.
- Do not mark an Android row complete until tests run on the target implementation.
