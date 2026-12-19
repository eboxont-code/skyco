import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const root = readFileSync(new URL("./__root.tsx", import.meta.url), "utf8");
const projects = readFileSync(new URL("../lib/projects.ts", import.meta.url), "utf8");
const notFound = root.match(
  /function NotFoundComponent\(\) \{([\s\S]*?)\n\}\n\nfunction ErrorComponent/,
)?.[1];

test("404 product suggestions come from the current live registry", () => {
  assert.ok(notFound);
  assert.match(root, /import \{ liveProjects \} from "\.\.\/lib\/projects";/);
  assert.match(notFound, /\{liveProjects\.map\(\(project\) => \(/);
  assert.match(notFound, /to=\{project\.path \?\? "\/"\}/);
});

test("the registry exposes only the three current published paths", () => {
  const registry = projects.match(
    /export const projectRegistry: SkyCoProject\[\] = \[([\s\S]*?)\n\];/,
  )?.[1];
  assert.ok(registry);
  const paths = [...registry.matchAll(/^\s+path: "(\/[^"]+)",$/gm)].map(([, path]) => path);
  assert.deepEqual(paths, ["/chronos", "/grocery", "/float"]);
  assert.match(
    projects,
    /export const liveProjects: ResolvedProject\[\] = splitDirectory\(fallbackDirectory\)\.live;/,
  );
});

test("404 retains the help links and accessible touch targets", () => {
  assert.ok(notFound);
  assert.match(notFound, /aria-label="Helpful links"/);
  assert.match(notFound, /Back to the SkyCo hub/);
  assert.match(notFound, /min-h-11/);
  assert.match(notFound, /focus-visible:ring-2/);
});
