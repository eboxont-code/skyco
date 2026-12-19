import assert from "node:assert/strict";
import { test } from "node:test";
import {
  entryHref,
  fallbackDirectory,
  hrefForSlug,
  liveProjects,
  projectRegistry,
  splitDirectory,
} from "./projects.ts";

test("the three current tools resolve to first-party SkyCo routes", () => {
  const paths = ["/chronos", "/grocery", "/float"];
  assert.deepEqual(
    liveProjects.map((project) => project.path),
    paths,
  );
  assert.deepEqual(
    liveProjects.map((project) => project.href),
    paths.map((path) => `https://skyco.online${path}`),
  );
});

test("the live directory contains exactly three published tools", () => {
  assert.equal(liveProjects.length, 3);
  assert.deepEqual(
    projectRegistry.filter((project) => project.path).map((project) => project.slug),
    ["chronos", "grocery-packs", "float"],
  );
});

test("Budget & Expenses and Daily Notes remain planned without routes", () => {
  const { upcoming } = splitDirectory(fallbackDirectory);
  assert.deepEqual(
    upcoming.map((project) => project.name),
    ["Budget & Expenses", "Daily Notes"],
  );
  assert.ok(
    upcoming.every((project) => !project.live && !project.path && project.candidates.length === 0),
  );
});

test("live fallback URLs use canonical first-party paths", () => {
  for (const project of liveProjects) {
    assert.ok(project.path);
    assert.equal(project.href, `https://skyco.online${project.path}`);
    assert.equal(entryHref(project), project.path);
    assert.equal(hrefForSlug(project.slug), project.href);
  }
});

test("splitting the directory preserves every registry entry exactly once", () => {
  const { live, upcoming } = splitDirectory(fallbackDirectory);
  assert.equal(live.length + upcoming.length, projectRegistry.length);
  assert.deepEqual(
    [...live, ...upcoming].map((project) => project.slug).sort(),
    projectRegistry.map((project) => project.slug).sort(),
  );
});
