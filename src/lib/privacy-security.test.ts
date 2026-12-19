import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { liveProjects } from "./projects.ts";

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8").replace(/\s+/g, " ");
const privacy = read("../routes/privacy.tsx");
const security = read("../routes/security.tsx");
const terms = read("../routes/terms.tsx");
const floatShare = read("./float-share.ts");
const floatGuest = read("./float-guest.ts");
const groceryPreview = read("../components/experiences/GroceryPackPreview.tsx");
const chronos = read("../components/experiences/ChronosCalendars.tsx");
const waitlistSchema = read("./waitlist-schema.ts");
const waitlistFunction = read("./waitlist.functions.ts");
const contactForm = read("../components/ContactForm.tsx");

test("privacy and security coverage follows the current three-tool registry", () => {
  assert.equal(liveProjects.length, 3);
  for (const project of liveProjects) {
    assert.ok(privacy.includes(project.name));
    assert.ok(security.includes(project.name));
  }
  assert.match(privacy, /its three shipped tools/);
  assert.match(privacy, /id="cookies"/);
  assert.match(privacy, /id="retention-and-deletion"/);
  assert.match(security, /What each tool stores/);
});

test("Chronos and Grocery browser behavior matches the privacy disclosures", () => {
  assert.match(chronos, /chronosPageMemoryNote/);
  assert.match(privacy, /selected date is reflected in the page URL/);
  assert.match(privacy, /comparison date and date-of-birth inputs remain in page memory/);
  assert.match(groceryPreview, /localStorage/);
  assert.match(privacy, /Checked items are stored per pack in this browser/);
  assert.match(privacy, /selected household size is also stored/);
});

test("Float guest data stays local and share payload is disclosed as readable", () => {
  assert.match(floatGuest, /window\.localStorage\.setItem/);
  assert.match(privacy, /choose Keep my numbers as a guest/);
  assert.match(security, /not application-level encrypted/);
  assert.match(floatShare, /btoa\(binary\)/);
  assert.match(privacy, /Base64 is not encryption/);
  assert.match(security, /anyone with the link can decode and read those figures/);
  assert.match(terms, /Float is a planning aid/);
});

test("Float waitlist disclosure matches the server-side signup path", () => {
  for (const field of ["product", "name", "email"]) assert.ok(waitlistSchema.includes(field));
  assert.match(waitlistFunction, /waitlist_submissions/);
  assert.match(privacy, /waitlist/);
  assert.match(security, /waitlist form/);
});

test("Support disclosure matches the local draft and mail handoff", () => {
  assert.match(contactForm, /sessionStorage\.setItem/);
  assert.match(contactForm, /mailto:/);
  assert.match(privacy, /session storage/);
  assert.match(security, /mail app/);
});

test("public trust copy avoids stale product and provider references", () => {
  const publicCopy = [
    privacy,
    security,
    terms,
    read("../routes/about.tsx"),
    read("../routes/faq.tsx"),
  ].join(" ");
  assert.match(publicCopy, /Chronos/);
  assert.match(publicCopy, /Grocery/);
  assert.match(publicCopy, /Float/);
});
