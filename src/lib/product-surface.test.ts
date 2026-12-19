import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  chronosBoundaryNote,
  chronosPageMemoryNote,
  floatSummary,
  groceryLocalNote,
} from "./product-surface.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

test("Float summaries name the period and explain browser storage", () => {
  const saved = floatSummary({
    windowLabel: "This week, 1–7 Dec",
    spendable: "A$100.00",
    income: "A$200.00",
    bills: "A$80.00",
    bnpl: "A$20.00",
    savedInBrowser: true,
  });
  assert.match(saved, /A\$100\.00 left to spend/);
  assert.match(saved, /Saved in this browser only/);
  const unsaved = floatSummary({
    windowLabel: "This week",
    spendable: "A$0.00",
    income: "A$0.00",
    bills: "A$0.00",
    bnpl: "A$0.00",
    savedInBrowser: false,
  });
  assert.match(unsaved, /page memory until you choose guest mode/);
});

test("remaining product surfaces preserve accurate local-data wording", () => {
  const chronos = read("../components/experiences/ChronosCalendars.tsx");
  const grocery = read("../components/experiences/GroceryPackPreview.tsx");
  const planner = read("../components/float/FloatPlanner.tsx");
  const chart = read("../components/float/OutgoingsChart.tsx");
  const terms = read("../routes/terms.tsx");

  assert.match(chronos, /chronosBoundaryNote/);
  assert.match(chronos, /chronosPageMemoryNote/);
  assert.match(grocery, /groceryLocalNote/);
  assert.match(planner, /floatSummary/);
  assert.match(chart, /No pay, bills or BNPL in this window/);
  assert.match(chronosBoundaryNote, /regional authority/);
  assert.match(chronosPageMemoryNote, /page memory/);
  assert.match(groceryLocalNote, /blocks storage/);
  assert.doesNotMatch(grocery, /dinner|meal plan|cook|kitchen/i);
  assert.doesNotMatch(terms, /meal plan|cookery|kitchen/i);
  assert.match(grocery, /ready shopping list/i);
});

test("shared product pages render their route-specific purpose and explanation", () => {
  const productPage = read("../components/ProductPage.tsx");
  assert.match(productPage, /\{intro\}/);
  assert.match(productPage, /\{headline\}/);
});
