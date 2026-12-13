import assert from "node:assert/strict";
import { test } from "node:test";
import {
  THEME_STORAGE_KEY,
  parseThemeMode,
  readStoredTheme,
  themeBootScript,
  themeDom,
  writeStoredTheme,
} from "./theme.ts";

test("unknown theme values fall back to system", () => {
  assert.equal(parseThemeMode(null), "system");
  assert.equal(parseThemeMode(""), "system");
  assert.equal(parseThemeMode("sepia"), "system");
  assert.equal(parseThemeMode("light"), "light");
  assert.equal(parseThemeMode("dark"), "dark");
  assert.equal(parseThemeMode("system"), "system");
});

test("theme DOM state forces light, forces dark, or follows the system with the dark class", () => {
  assert.deepEqual(themeDom("light", true), { attribute: "light", darkClass: false });
  assert.deepEqual(themeDom("dark", false), { attribute: "dark", darkClass: true });
  assert.deepEqual(themeDom("system", true), { attribute: null, darkClass: true });
  assert.deepEqual(themeDom("system", false), { attribute: null, darkClass: false });
});

test("theme storage reads and writes only the named key", () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  };

  assert.equal(readStoredTheme(storage), "system");
  assert.equal(writeStoredTheme(storage, "dark"), true);
  assert.equal(values.get(THEME_STORAGE_KEY), "dark");
  assert.equal(readStoredTheme(storage), "dark");
  assert.equal(readStoredTheme(null), "system");
  assert.equal(writeStoredTheme(null, "light"), false);
});

test("blocked theme storage does not throw and does not pretend the write succeeded", () => {
  const storage = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
  };

  assert.equal(readStoredTheme(storage), "system");
  assert.equal(writeStoredTheme(storage, "light"), false);
});

test("the boot script names the storage key and sets data-theme plus the dark class before paint", () => {
  assert.match(themeBootScript, /skyco\.theme/);
  assert.match(themeBootScript, /data-theme/);
  assert.match(themeBootScript, /classList\.toggle\("dark"/);
  assert.match(themeBootScript, /prefers-color-scheme: dark/);
  assert.doesNotMatch(themeBootScript, /aggregateRating|Lovable/);
});
