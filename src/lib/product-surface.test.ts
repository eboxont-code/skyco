import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  chronosBoundaryNote,
  chronosPageMemoryNote,
  currenseeLocalNote,
  floatSummary,
  groceryLocalNote,
  rateSurfaceTone,
  tradePreviewCopy,
  tradePreviewState,
} from "./product-surface.ts";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

test("rate tone is Fresh only for a current payload", () => {
  assert.equal(rateSurfaceTone({ hasRate: false, stale: false, failed: false }), null);
  assert.equal(rateSurfaceTone({ hasRate: false, stale: false, failed: true }), "error");
  assert.equal(rateSurfaceTone({ hasRate: true, stale: true, failed: false }), "stale");
  assert.equal(rateSurfaceTone({ hasRate: true, stale: false, failed: true }), "stale");
  assert.equal(rateSurfaceTone({ hasRate: true, stale: false, failed: false }), "live");
});

test("trade preview distinguishes empty, warning, error and a ready reading", () => {
  assert.equal(tradePreviewState("  ", null), "empty");
  assert.equal(
    tradePreviewState("bought two things", { status: "ambiguous", message: "x" }),
    "ambiguous",
  );
  assert.equal(tradePreviewState("hello", null), "unrecognised");
  assert.equal(tradePreviewState("bought 1 AAA", { action: "Buy" }), "ready");
  assert.match(tradePreviewCopy.empty, /Type one trade/);
  assert.match(tradePreviewCopy.pageMemory, /page memory/);
  assert.doesNotMatch(tradePreviewCopy.pageMemory, /saved in this browser/i);
});

test("float summary names the window and the storage limit", () => {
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

test("tool surfaces keep local-only copy and shopping-list wording", () => {
  const converter = read("../components/experiences/CurrenSeeConverter.tsx");
  const chronos = read("../components/experiences/ChronosCalendars.tsx");
  const finance = read("../components/experiences/FinanceParser.tsx");
  const grocery = read("../components/experiences/GroceryPackPreview.tsx");
  const planner = read("../components/float/FloatPlanner.tsx");
  const chart = read("../components/float/OutgoingsChart.tsx");
  const terms = read("../routes/terms.tsx");

  assert.match(converter, /currenseeLocalNote/);
  assert.match(chronos, /chronosBoundaryNote/);
  assert.match(chronos, /chronosPageMemoryNote/);
  assert.match(finance, /tradePreviewCopy\.pageMemory/);
  assert.match(grocery, /groceryLocalNote/);
  assert.match(currenseeLocalNote, /stay in this browser/);
  assert.match(chronosBoundaryNote, /regional authority/);
  assert.match(chronosPageMemoryNote, /page memory/);
  assert.match(groceryLocalNote, /blocks storage/);
  assert.match(planner, /floatSummary/);
  assert.match(converter, /var\(--chart-1\)/);
  assert.match(chart, /var\(--chart-1\)/);
  assert.match(chart, /No pay, bills or BNPL in this window/);
  assert.doesNotMatch(grocery, /dinner|meal plan|cook|kitchen/i);
  assert.doesNotMatch(terms, /meal plan|cookery|kitchen/i);
  assert.match(grocery, /ready shopping list/i);
});
