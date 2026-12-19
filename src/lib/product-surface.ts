export const chronosBoundaryNote =
  "Chinese, Hebrew, Persian and Indian Saka readings use this browser's calendar data. A regional authority can publish a different civil date.";

export const chronosPageMemoryNote =
  "The comparison date and date of birth stay in page memory for this visit. The selected date is placed in the page URL when you change it. The conversion runs in this browser.";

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
