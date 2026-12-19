import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { FLOAT_PAGES } from "./float-pages";
import { projectRegistry } from "./projects";

const SITE = "https://skyco.online";
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const robots = readFileSync(new URL("../../public/robots.txt", import.meta.url), "utf8");
const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
  block,
  url: block.match(/<loc>([^<]+)<\/loc>/)?.[1],
  lastmod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
}));
const urls = entries.map((entry) => entry.url).filter((url): url is string => Boolean(url));

function validDate(value: string | undefined): boolean {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

test("sitemap URLs are unique canonical HTTPS URLs", () => {
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.equal(entries.length, urls.length);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.every((url) => url.startsWith(`${SITE}/`) && !url.includes("?") && !url.includes("#")));
});

test("sitemap includes current tools and excludes retired product paths", () => {
  const expected = projectRegistry.flatMap((project) => project.path ? [`${SITE}${project.path}`] : []);
  assert.deepEqual(expected.filter((url) => !urls.includes(url)), []);
  assert.ok(!urls.includes(`${SITE}/currensee`));
  assert.ok(!urls.includes(`${SITE}/finance-friend`));
  assert.ok(!urls.includes(`${SITE}/finance`));
  assert.ok(!urls.some((url) => url.startsWith(`${SITE}/currensee/`)));
  assert.ok(!urls.includes(`${SITE}/guides/sending-money-to-nepal-from-australia`));
});

test("sitemap contains exactly the registered Float landing pages", () => {
  const expected = FLOAT_PAGES.map((page) => `${SITE}/float/${page.slug}`).sort();
  assert.deepEqual(urls.filter((url) => url.startsWith(`${SITE}/float/`)).sort(), expected);
});

test("every sitemap entry has one location and a valid last-modified date", () => {
  for (const entry of entries) {
    assert.equal((entry.block.match(/<loc>/g) ?? []).length, 1);
    assert.equal((entry.block.match(/<lastmod>/g) ?? []).length, 1);
    assert.ok(validDate(entry.lastmod));
  }
});

test("robots.txt advertises the canonical sitemap", () => {
  assert.match(robots, /^Sitemap:\s+https:\/\/skyco\.online\/sitemap\.xml$/m);
});
