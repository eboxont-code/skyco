import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { liveProjects } from "./projects.ts";
import { availabilityAnswer, dataStorageAnswer, fiveToolIntro } from "./shell-copy.ts";
import { legalLinks, SUPPORT_EMAIL, trustStrip } from "./site-nav.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

const publicSources = [
  "../routes/index.tsx",
  "../routes/about.tsx",
  "../routes/faq.tsx",
  "../routes/support.tsx",
  "../routes/status.tsx",
  "../routes/privacy.tsx",
  "../routes/security.tsx",
  "../components/Hero.tsx",
  "../components/HeroShowcase.tsx",
  "../components/ToolsGrid.tsx",
  "../components/Mission.tsx",
  "../components/TrustBand.tsx",
  "../components/HelpSection.tsx",
  "../components/Navbar.tsx",
  "../components/ThemeSwitch.tsx",
  "../components/UtilityContext.tsx",
  "../components/Footer.tsx",
  "../components/ProductPage.tsx",
  "../components/PageShell.tsx",
  "../lib/shell-copy.ts",
  "../lib/tool-context.ts",
  "../lib/projects.ts",
];

test("the hub sentence names every shipped product once", () => {
  assert.equal(liveProjects.length, 5);
  for (const project of liveProjects) {
    assert.equal(fiveToolIntro.split(project.name).length - 1, 1, project.name);
  }
  assert.match(fiveToolIntro, /five browser tools/);
  assert.match(dataStorageAnswer, /CurrenSee/);
  assert.match(dataStorageAnswer, /Float/);
  assert.match(availabilityAnswer, /not a continuous uptime check/);
});

test("homepage, FAQ and about use the shared five-tool disclosure", () => {
  const home = read("../routes/index.tsx");
  const faq = read("../routes/faq.tsx");
  const about = read("../routes/about.tsx");
  assert.match(home, /fiveToolIntro/);
  assert.match(home, /TrustBand/);
  assert.match(
    read("../components/Hero.tsx") +
      read("../components/HelpSection.tsx") +
      read("../components/TrustBand.tsx"),
    /support@skyco\.online|SUPPORT_EMAIL/,
  );
  assert.match(faq, /fiveToolIntro/);
  assert.match(faq, /dataStorageAnswer/);
  assert.match(faq, /availabilityAnswer/);
  assert.match(about, /five published tools/);
  assert.doesNotMatch(about, /not cooking/);
});

test("shell navigation exposes status, support and every legal link", () => {
  const navbar = read("../components/Navbar.tsx");
  const footer = read("../components/Footer.tsx");
  const trust = read("../components/TrustBand.tsx");
  assert.match(navbar, /legalLinks/);
  assert.match(navbar, /l\.to === "\/status"/);
  assert.match(navbar, /to="\/support"/);
  assert.match(navbar, /ThemeSwitch/);
  assert.match(read("../components/ThemeSwitch.tsx"), /Colour theme/);
  assert.match(read("../lib/theme.ts"), /skyco\.theme/);
  assert.match(footer, /SUPPORT_EMAIL/);
  assert.match(footer, /trustStrip/);
  assert.match(trust, /trustStrip/);
  for (const link of legalLinks) {
    assert.ok(
      trustStrip.some((item) => item.to === link.to),
      link.to,
    );
  }
  assert.equal(SUPPORT_EMAIL, "support@skyco.online");
});

test("published status is labelled without a fake uptime dot", () => {
  const tools = read("../components/ToolsGrid.tsx");
  const product = read("../components/ProductPage.tsx");
  const status = read("../routes/status.tsx");
  for (const source of [product, status]) {
    assert.match(source, /StatusBadge/);
    assert.doesNotMatch(source, /bg-emerald-500/);
  }
  assert.doesNotMatch(tools, /bg-emerald-500/);
  assert.doesNotMatch(tools, /not a live uptime light/);
  assert.doesNotMatch(read("../components/Hero.tsx"), /Reference rates show their source/);
  assert.match(status, /not continuous uptime|not a continuous uptime/);
  assert.match(read("../components/StatusBadge.tsx"), /Not a continuous uptime check/);
});

test("public shell copy avoids cookery language and Lovable branding", () => {
  const combined = publicSources.map((path) => read(path)).join("\n");
  assert.doesNotMatch(combined, /kitchen|cookery|meal plan|not cooking/i);
  assert.doesNotMatch(combined, /Lovable|lovable\.dev|lovable\.app/i);
});

test("design tokens cover status, tabular numbers, focus and reduced motion", () => {
  const css = read("../styles.css");
  const buttonStyles = read("../components/ui/button-variants.ts");
  for (const token of [
    "--status-live",
    "--status-stale",
    "--status-warning",
    "--status-error",
    "--status-unavailable",
    "--link",
    "--button-fill",
  ]) {
    assert.match(css, new RegExp(token));
  }
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /font-variant-numeric:\s*tabular-nums/);
  assert.match(css, /prefers-color-scheme:\s*dark/);
  assert.match(buttonStyles, /min-h-11/);
  assert.match(buttonStyles, /focus-visible:ring-2/);
});
