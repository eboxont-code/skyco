import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { faqPageScript, organizationScript, ORGANIZATION_LOGO } from "./seo.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

const pages = [
  {
    file: "../routes/index.tsx",
    title: "SkyCo | Small web tools for everyday life",
    canonical: "https://skyco.online/",
  },
  {
    file: "../routes/currensee.tsx",
    title: "CurrenSee | Currency and crypto reference converter | SkyCo",
    canonical: "https://skyco.online/currensee",
  },
  {
    file: "../routes/chronos.tsx",
    title: "Chronos: one date in seven calendars | SkyCo",
    canonical: "https://skyco.online/chronos",
  },
  {
    file: "../routes/finance-friend.tsx",
    title: "My Finance Friend: plain English trade parser | SkyCo",
    canonical: "https://skyco.online/finance-friend",
  },
  {
    file: "../routes/grocery.tsx",
    title: "Grocery Packs: ready shopping lists | SkyCo",
    canonical: "https://skyco.online/grocery",
  },
  {
    file: "../routes/float.tsx",
    title: "Float | What you can spend this week after bills and BNPL",
    canonical: "https://skyco.online/float",
  },
  {
    file: "../routes/about.tsx",
    title: "About SkyCo | A studio for small, useful web tools",
    canonical: "https://skyco.online/about",
  },
  {
    file: "../routes/faq.tsx",
    title: "Frequently Asked Questions | SkyCo",
    canonical: "https://skyco.online/faq",
  },
  {
    file: "../routes/support.tsx",
    title: "SkyCo support: report a problem or ask a question",
    canonical: "https://skyco.online/support",
  },
  {
    file: "../routes/status.tsx",
    title: "SkyCo product status: published and planned tools",
    canonical: "https://skyco.online/status",
  },
  {
    file: "../routes/privacy.tsx",
    title: "Privacy policy for SkyCo web tools",
    canonical: "https://skyco.online/privacy",
  },
  {
    file: "../routes/security.tsx",
    title: "Security and Data Handling | SkyCo",
    canonical: "https://skyco.online/security",
  },
  {
    file: "../routes/terms.tsx",
    title: "Terms of use for SkyCo web tools",
    canonical: "https://skyco.online/terms",
  },
  {
    file: "../routes/changelog.tsx",
    title: "What's new at SkyCo: changelog and updates",
    canonical: "https://skyco.online/changelog",
  },
] as const;

test("hub, tools and trust pages each have a unique title, description and canonical", () => {
  const titles = pages.map((page) => page.title);
  assert.equal(new Set(titles).size, titles.length);

  for (const page of pages) {
    const source = read(page.file);
    assert.ok(source.includes(page.title), page.file);
    assert.ok(source.includes(page.canonical), page.file);
    assert.match(source, /name: "description"|content: DESCRIPTION/);
    assert.match(source, /rel: "canonical"/);
    assert.doesNotMatch(source, /<h1/, `${page.file} should use the shared shell heading`);
  }
});

test("tool pages keep one shell heading and a below-tool context", () => {
  for (const file of [
    "../routes/currensee.tsx",
    "../routes/chronos.tsx",
    "../routes/finance-friend.tsx",
    "../routes/grocery.tsx",
    "../routes/float.tsx",
  ]) {
    const source = read(file);
    assert.match(source, /ProductPage/);
    assert.match(source, /UtilityContext/);
    assert.match(source, /productAppScript\(/);
  }
});

test("organization structured data is honest and first-party", () => {
  const schema = JSON.parse(
    organizationScript([
      { name: "CurrenSee", path: "/currensee", tagline: "Currency and crypto reference converter" },
    ]).children,
  );

  assert.equal(schema["@type"], "Organization");
  assert.equal(schema.email, "support@skyco.online");
  assert.equal(schema.logo, ORGANIZATION_LOGO);
  assert.equal(schema.logo, "https://skyco.online/icons/icon-512.png");
  assert.equal(schema.subOrganization[0].url, "https://skyco.online/currensee");
  assert.equal(schema.aggregateRating, undefined);
  assert.equal(schema.review, undefined);
  assert.doesNotMatch(JSON.stringify(schema), /__l5e|lovable/i);

  const root = read("../routes/__root.tsx");
  assert.match(root, /organizationScript\(liveProjects\)/);
  assert.match(root, /themeBootScript/);
  assert.doesNotMatch(root, /__l5e/);
});

test("FAQ structured data repeats the visible answer text and invents no ratings", () => {
  const items = [
    {
      q: "Do I need an account?",
      text: "No. The five tools currently running on SkyCo can be used without an account.",
    },
  ];
  const schema = JSON.parse(faqPageScript(items).children);

  assert.equal(schema["@type"], "FAQPage");
  assert.equal(schema.mainEntity[0].name, items[0].q);
  assert.equal(schema.mainEntity[0].acceptedAnswer.text, items[0].text);
  assert.equal(schema.aggregateRating, undefined);

  const faq = read("../routes/faq.tsx");
  assert.match(faq, /faqPageScript\(faqs\)/);
  assert.match(faq, /support@skyco\.online/);
});

test("support copy does not claim the status page checks every product continuously", () => {
  const support = read("../routes/support.tsx");
  assert.match(support, /support@skyco\.online/);
  assert.doesNotMatch(support, /checks each product live/);
  assert.match(support, /does not watch\s+every product continuously/);
});
