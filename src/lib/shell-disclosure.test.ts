import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { liveProjects } from "./projects.ts";
import { availabilityAnswer, dataStorageAnswer, threeToolIntro } from "./shell-copy.ts";
import { toolContexts } from "./tool-context.ts";
import { legalLinks, SUPPORT_EMAIL, trustStrip } from "./site-nav.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

test("the shared product summary names the three published tools", () => {
  assert.equal(liveProjects.length, 3);
  for (const project of liveProjects)
    assert.ok(threeToolIntro.includes(project.name.replace("SkyCo ", "")));
  assert.match(threeToolIntro, /three free browser tools/);
  assert.match(dataStorageAnswer, /Chronos/);
  assert.match(dataStorageAnswer, /Grocery/);
  assert.match(dataStorageAnswer, /Float/);
  assert.match(availabilityAnswer, /not continuous uptime monitoring/);
});

test("Float data note covers all supported planning periods", () => {
  assert.match(toolContexts.float.data, /selected week, fortnight or month/);
  assert.doesNotMatch(toolContexts.float.data, /weekly figure/);
});

test("homepage is a launch surface with discoverable visible and structured answers", () => {
  const home = read("../routes/index.tsx");
  const root = read("../routes/__root.tsx");
  assert.match(home, /<Hero \/>/);
  assert.match(home, /<ToolsGrid directory=\{directory\} \/>/);
  assert.match(home, /faqPageScript\(HOME_FAQS\)/);
  assert.match(home, /<QuestionAnswers/);
  assert.match(root, /<MobileTabBar\s*\/>/);
  assert.doesNotMatch(home, /currency pair|rate shortcuts|converter/i);
});

test("mobile navigation is app-like, persistent, and sized for touch", () => {
  const tabs = read("../components/MobileTabBar.tsx");
  const css = read("../styles.css");
  assert.match(tabs, /aria-label="App navigation"/);
  assert.match(tabs, /aria-current=\{active \? "page" : undefined\}/);
  assert.match(tabs, /CalendarDays/);
  assert.match(tabs, /ShoppingBasket/);
  assert.match(tabs, /Wallet/);
  assert.match(css, /\.mobile-tab-bar/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /@media \(min-width: 768px\)/);
});

test("shell navigation keeps support, status and legal pages available", () => {
  const navbar = read("../components/Navbar.tsx");
  const footer = read("../components/Footer.tsx");
  const trust = read("../components/TrustBand.tsx");
  assert.match(navbar, /legalLinks/);
  assert.match(navbar, /to="\/support"/);
  assert.match(footer, /SUPPORT_EMAIL/);
  assert.match(footer, /trustStrip/);
  assert.match(trust, /trustStrip/);
  for (const link of legalLinks)
    assert.ok(
      trustStrip.some((item) => item.to === link.to),
      link.to,
    );
  assert.equal(SUPPORT_EMAIL, "support@skyco.online");
});

test("public pages use consistent tool and data disclosures", () => {
  const about = read("../routes/about.tsx");
  const faq = read("../routes/faq.tsx");
  const security = read("../routes/security.tsx");
  const privacy = read("../routes/privacy.tsx");
  const status = read("../routes/status.tsx");
  const terms = read("../routes/terms.tsx");
  assert.match(about, /three published tools/);
  assert.match(faq, /three available SkyCo tools/);
  assert.match(security, /Chronos/);
  assert.match(security, /SkyCo Grocery Packs/);
  assert.match(security, /Float/);
  assert.match(privacy, /Chronos/);
  assert.match(privacy, /Grocery/);
  assert.match(privacy, /Float/);
  assert.match(status, /Published status is not continuous uptime monitoring/);
  assert.doesNotMatch(status, /RateCheck|getRate/);
  assert.match(terms, /Float is a planning aid/);
});

test("support details and accessible design tokens remain available", () => {
  assert.match(read("../components/HelpSection.tsx"), /support@skyco\.online/);
  const css = read("../styles.css");
  for (const token of ["--link", "--button-fill", "--status-live", "--status-error"])
    assert.ok(css.includes(token));
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /font-variant-numeric:\s*tabular-nums/);
});
