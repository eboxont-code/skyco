import assert from "node:assert/strict";
import { test } from "node:test";
import { fallbackDirectory } from "./projects.ts";
import { companyLinks, legalLinks } from "./site-nav.ts";
import { buildLlmsContent, resolveLlmsDirectory } from "./llms-content.ts";

test("the generated Projects section lists the three current tools", () => {
  const body = buildLlmsContent(fallbackDirectory, companyLinks, legalLinks);
  const projects = body.split("## Projects\n\n")[1]?.split("\n## Planned — not live yet")[0];
  assert.match(body, /3 products are live today\./);
  assert.ok(projects);
  for (const project of fallbackDirectory.filter((entry) => entry.live)) {
    assert.ok(project.path);
    assert.ok(projects.includes(`${project.name}: ${project.job ?? project.tagline} https://skyco.online${project.path}`));
  }
  assert.equal(projects.trim().split("\n").length, 3);
  assert.doesNotMatch(projects, /CurrenSee|My Finance Friend|finance-friend|currensee/i);
});

test("planned products stay planned and never receive live URLs", () => {
  const body = buildLlmsContent(fallbackDirectory, companyLinks, legalLinks);
  const planned = body.split("## Planned — not live yet\n\n")[1];
  assert.ok(planned);
  for (const project of fallbackDirectory.filter((entry) => !entry.live)) {
    assert.ok(planned.includes(`- ${project.name}: ${project.description}`));
    assert.ok(!body.includes(`${project.name}: ${project.job ?? project.tagline} https://skyco.online`));
  }
});

test("generated content retains every shared company and legal page", () => {
  const body = buildLlmsContent(fallbackDirectory, companyLinks, legalLinks);
  for (const page of [...companyLinks, ...legalLinks]) {
    const description = page.description ?? `${page.label} information for SkyCo.`;
    assert.ok(body.includes(`- [${page.label}](https://skyco.online${page.to}): ${description}`));
  }
});

test("planned section is omitted when only current tools are supplied", () => {
  const body = buildLlmsContent(fallbackDirectory.filter((entry) => entry.live), [], []);
  assert.doesNotMatch(body, /Planned — not live yet/);
  assert.match(body, /3 products are live today\./);
});

test("the static registry is used when project discovery fails", async () => {
  const resolved = await resolveLlmsDirectory(() => { throw new Error("discovery unavailable"); }, fallbackDirectory);
  assert.strictEqual(resolved, fallbackDirectory);
  assert.match(buildLlmsContent(resolved, [], []), /3 products are live today\./);
});
