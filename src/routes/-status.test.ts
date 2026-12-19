import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const statusSource = await readFile(new URL("./status.tsx", import.meta.url), "utf8");

test("status page renders resolved published and upcoming products", () => {
  assert.match(statusSource, /const \{ live, upcoming \} = splitDirectory\(directory\)/);
  assert.match(statusSource, /\{live\.map\(\(project\) =>/);
  assert.match(statusSource, /upcoming\.map\(\(project\) =>/);
  assert.doesNotMatch(statusSource, /liveProjects\.map/);
});

test("status describes published routes without claiming continuous uptime", () => {
  assert.match(statusSource, /SkyCo product status: published and planned tools/);
  assert.match(statusSource, /Published status is not continuous uptime monitoring/);
  assert.doesNotMatch(statusSource, /RateCheck|getRate|rate provider/i);
  assert.match(statusSource, /https:\/\/skyco\.online\/status/);
});

test("published product links retain touch targets and visible keyboard focus", () => {
  const link = statusSource.match(/<Link\s+to=\{project\.path\}[\s\S]*?<\/Link>/)?.[0];
  assert.ok(link);
  assert.match(link, /min-h-11/);
  assert.match(link, /focus-visible:outline-none/);
  assert.match(link, /focus-visible:ring-2/);
});
