import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { faqPageScript, organizationScript, ORGANIZATION_LOGO } from "./seo.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

const pages = [
  {
    file: "../routes/index.tsx",
    title: "SkyCo | Thoughtful software for everyday life",
    canonical: "https://skyco.online/",
  },
  {
    file: "../routes/chronos.tsx",
    title: "Chronos: one date in seven calendars | SkyCo",
    canonical: "https://skyco.online/chronos",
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
    title: "About SkyCo | Independent software studio",
    canonical: "https://skyco.online/about",
  },
  {
    file: "../routes/faq.tsx",
    title: "SkyCo FAQ: tools, privacy and using SkyCo on mobile",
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

test("hub, tools and trust pages each have unique titles, descriptions and canonicals", () => {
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

test("current tool routes keep one shell heading, context and structured app data", () => {
  for (const file of ["../routes/chronos.tsx", "../routes/grocery.tsx", "../routes/float.tsx"]) {
    const source = read(file);
    assert.match(source, /ProductPage/);
    assert.match(source, /UtilityContext/);
    assert.match(source, /productAppScript\(/);
  }
});

test("organization structured data contains only current first-party products", () => {
  const schema = JSON.parse(
    organizationScript([
      { name: "Chronos", path: "/chronos", tagline: "Seven calendar systems" },
      { name: "Grocery Packs", path: "/grocery", tagline: "Ready-to-use shopping lists" },
      { name: "Float", path: "/float", tagline: "Weekly spending planner" },
    ]).children,
  );
  assert.equal(schema["@type"], "Organization");
  assert.equal(schema.email, "support@skyco.online");
  assert.equal(schema.logo, ORGANIZATION_LOGO);
  assert.deepEqual(
    schema.subOrganization.map((item: { name: string }) => item.name),
    ["Chronos", "Grocery Packs", "Float"],
  );
  assert.equal(schema.aggregateRating, undefined);
  assert.equal(schema.review, undefined);
  const root = read("../routes/__root.tsx");
  assert.match(root, /organizationScript\(liveProjects\)/);
  assert.match(root, /themeBootScript/);
});

test("FAQ structured data repeats visible answer text and avoids invented ratings", () => {
  const items = [
    {
      q: "Do I need an account?",
      text: "No. Each current SkyCo tool can be used without an account.",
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

test("support copy does not promise continuous product monitoring", () => {
  const support = read("../routes/support.tsx");
  assert.match(support, /support@skyco\.online/);
  assert.doesNotMatch(support, /checks each product live/);
  assert.match(support, /does not watch\s+every product continuously/);
});

test("public trust structured descriptions use the canonical brand language", () => {
  const brand = read("./brand.ts");
  assert.match(brand, /independent software studio building focused digital tools/);

  for (const file of [
    "../routes/support.tsx",
    "../routes/privacy.tsx",
    "../routes/terms.tsx",
    "../routes/changelog.tsx",
  ]) {
    const source = read(file);
    assert.match(source, /pageScript\(/);
    assert.match(source, /BRAND_SHORT_DESCRIPTION/);
    assert.doesNotMatch(source, /founder-led studio of small web tools/i, file);
  }
});

test("changelog records the P3 showroom release on its actual ship date", () => {
  const source = read("./changelog.ts");
  assert.match(source, /date: "2026-12-20"/);
  assert.match(source, /The SkyCo homepage becomes a premium product showroom/);
  assert.match(source, /real working interfaces/);
});

test("published budgeting guide does not promote retired or unavailable tools", () => {
  const guide = read("../routes/guides.budgeting-in-australia-for-new-arrivals.tsx");
  assert.doesNotMatch(guide, /CurrenSee|My Finance Friend/);
  assert.ok(!guide.includes("/currensee"));
  assert.ok(!guide.includes("/finance-friend"));
  assert.ok(!guide.includes("sending-money-to-nepal-from-australia"));
  assert.match(guide.replace(/\\s+/g, " "), /A reference rate is not a transfer quote/);
  assert.match(guide, /compare the final amount each transfer service says will arrive/);
});

test("support product FAQs include only the three currently published tools", () => {
  const source = read("../components/ProductFaqs.tsx");
  for (const name of ["Chronos", "Grocery Packs", "Float"]) {
    assert.match(source, new RegExp(`name: "${name}"`));
  }
  assert.doesNotMatch(source, /CurrenSee|My Finance Friend|\/currensee|\/finance-friend/);
  assert.equal((source.match(/ {4}name: "/g) ?? []).length, 3);
  assert.match(
    source,
    /Gregorian, Nepali \(Bikram Sambat\), Hijri \(Islamic\), Hebrew, Chinese, Persian and Indian Saka/,
  );
  assert.match(
    source,
    /Chronos shows Nepali Bikram Sambat and the Indian national Saka calendar as distinct readings/,
  );
  assert.match(
    source,
    /Chronos shows selected monthly observances for some calendars as reference dates/,
  );

  assert.doesNotMatch(source, /Indian national Saka calendar, not Bikram Sambat/);

  const contexts = read("./tool-context.ts");
  assert.ok(contexts.includes('export type HubPath = "/chronos" | "/grocery" | "/float";'));
  assert.doesNotMatch(contexts, /CurrenSee|My Finance Friend|\/currensee|\/finance-friend/);
});

test("support contact form only lists current topics and published tools", () => {
  const form = read("../components/ContactForm.tsx");
  for (const option of [
    "General",
    "Bug report",
    "Feature or product idea",
    "Privacy or security",
    "The SkyCo site",
    "Chronos",
    "Grocery Packs",
    "Float",
  ]) {
    assert.ok(form.includes(`"${option}"`), `Missing support option: ${option}`);
  }
  assert.doesNotMatch(form, /CurrenSee|My Finance Friend|Finance Friend|currensee|finance-friend/);
});
