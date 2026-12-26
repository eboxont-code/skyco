import assert from "node:assert/strict";
import { test } from "node:test";
import { clearGuest, readGuest, saveGuest } from "./float-guest";
import type { SharePayload } from "./float-share";

const KEY = "skyco.float.guest.v1";
const payload: SharePayload = {
  income: [{ name: "Wages", amount: 1420, date: "2026-12-30", frequency: "fortnightly" }],
  bills: [{ name: "Rent", amount: 620, date: "2026-12-27", frequency: "weekly" }],
  bnpl: [],
};

type StorageMethods = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function withWindow(localStorage: StorageMethods, run: () => void): void {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: { localStorage },
  });
  try {
    run();
  } finally {
    if (previous) Object.defineProperty(globalThis, "window", previous);
    else Reflect.deleteProperty(globalThis, "window");
  }
}

test("Float guest data round-trips only through the browser's named storage key", () => {
  const values = new Map<string, string>();
  const storage: StorageMethods = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => {
      values.set(key, value);
    },
    removeItem: (key) => {
      values.delete(key);
    },
  };

  withWindow(storage, () => {
    assert.equal(readGuest(), null);
    saveGuest(payload);
    assert.equal(values.get(KEY), JSON.stringify(payload));
    assert.deepEqual(readGuest(), payload);
    clearGuest();
    assert.equal(values.has(KEY), false);
    assert.equal(readGuest(), null);
  });
});

test("Float guest storage failures never break the planner's current visit", () => {
  const blocked: StorageMethods = {
    getItem: () => {
      throw new Error("Storage access denied");
    },
    setItem: () => {
      throw new Error("Storage access denied");
    },
    removeItem: () => {
      throw new Error("Storage access denied");
    },
  };

  withWindow(blocked, () => {
    assert.equal(readGuest(), null);
    assert.doesNotThrow(() => saveGuest(payload));
    assert.doesNotThrow(clearGuest);
  });
});

test("Float ignores malformed saved guest JSON without throwing", () => {
  const malformed: StorageMethods = {
    getItem: () => "{not valid JSON",
    setItem: () => {},
    removeItem: () => {},
  };

  withWindow(malformed, () => {
    assert.equal(readGuest(), null);
  });
});

test("Float does not attempt guest storage during server rendering", () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
  try {
    Reflect.deleteProperty(globalThis, "window");
    assert.equal(readGuest(), null);
  } finally {
    if (previous) Object.defineProperty(globalThis, "window", previous);
    else Reflect.deleteProperty(globalThis, "window");
  }
});
