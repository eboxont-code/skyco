import type { StatusTone } from "@/components/StatusBadge";

/**
 * Tone for a rate figure. `live` is the Fresh badge, and only after a payload
 * exists that is not stale and not a failed refresh. No payload means no badge.
 */
export function rateSurfaceTone(input: {
  hasRate: boolean;
  stale: boolean;
  failed: boolean;
}): StatusTone | null {
  if (!input.hasRate && input.failed) return "error";
  if (!input.hasRate) return null;
  if (input.stale || input.failed) return "stale";
  return "live";
}

export type TradePreviewState = "empty" | "ambiguous" | "unrecognised" | "ready";

export function tradePreviewState(
  text: string,
  result: { status: "ambiguous" } | object | null,
): TradePreviewState {
  if (!text.trim()) return "empty";
  if (result && "status" in result && result.status === "ambiguous") return "ambiguous";
  if (!result) return "unrecognised";
  return "ready";
}

export const tradePreviewCopy = {
  empty: "Type one trade to see the preview.",
  unrecognised:
    "I could not read a trade from that line yet. Include an action, a quantity and a ticker, for example: bought 50 shares of NVDA today at $145.",
  pageMemory:
    "The typed line and up to five recent holdings stay in page memory while this page is open. They are not sent to a server or written to browser storage.",
  checkFields: "Check every field yourself before relying on it.",
} as const;

export const chronosBoundaryNote =
  "Chinese, Hebrew, Persian and Indian Saka readings use this browser's calendar data. A regional authority can publish a different civil date.";

export const chronosPageMemoryNote =
  "The comparison date and date of birth stay in page memory for this visit. The selected date is placed in the page URL when you change it. The conversion runs in this browser.";

export const currenseeLocalNote =
  "Favourites, recent pairs, the last amount and saved conversions stay in this browser. Blocked storage does not stop a conversion. A saved conversion keeps the rate from the moment you saved it.";

export const groceryLocalNote =
  "Checked items and household size stay in this browser until you reset them or clear site data. If this browser blocks storage, the list still works for this visit.";

export function floatSummary(input: {
  windowLabel: string;
  spendable: string;
  income: string;
  bills: string;
  bnpl: string;
  savedInBrowser: boolean;
}): string {
  const storage = input.savedInBrowser
    ? "Saved in this browser only. Not sent to SkyCo."
    : "Not saved. These figures stay in page memory until you choose guest mode.";
  return `${input.windowLabel}: ${input.spendable} left to spend. ${input.income} in, minus ${input.bills} bills and ${input.bnpl} BNPL. ${storage}`;
}
