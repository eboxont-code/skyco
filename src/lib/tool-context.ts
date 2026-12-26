/** Below-the-tool notes. The tool itself stays above this copy. */
export type HubPath = "/chronos" | "/grocery" | "/float";

export type ToolContextNote = {
  steps: [string, string, string];
  data: string;
  related: { to: HubPath; label: string }[];
};

export const toolContexts = {
  chronos: {
    steps: [
      "Pick a date, or use Previous day, Next day or Today.",
      "Read that civil day in the seven calendars on the page.",
      "Copy the readings or compare two dates. A calendar file is created only if you ask for one.",
    ],
    data: "Conversion runs in this browser. The selected date is placed in the page URL. The comparison date and date of birth stay in page memory for this visit and are not written to browser storage. Lunar and regional dates can differ from a local ruling.",
    related: [
      { to: "/grocery", label: "Grocery Packs" },
      { to: "/float", label: "Float" },
    ],
  },
  "grocery-packs": {
    steps: [
      "Choose a sample pack and set the household size to 1, 2, 4 or 6 people.",
      "Tick items off while you shop. The list is grouped by store section.",
      "Copy, share or print the list when you need it outside the page.",
    ],
    data: "Packs are sample shopping lists stored with the site, not a live shop feed. Checked items and household size can stay in this browser, one record per pack. If storage is blocked, the list still works for this visit. Nothing is sent to SkyCo.",
    related: [
      { to: "/float", label: "Float" },
      { to: "/chronos", label: "Chronos" },
    ],
  },
  float: {
    steps: [
      "Start from the sample, then replace pay, bills and BNPL instalments with your own figures.",
      "Read the amount left for the week, fortnight or month.",
      "Keep the numbers in this browser only if you choose guest mode. A share link is created only after you confirm.",
    ],
    data: "The amount for the selected week, fortnight or month is calculated in this browser from what you type. Guest mode writes those entries to local storage and does not encrypt them. A share link is Base64 URL-safe text, not encryption. Float does not connect to a bank or a BNPL account.",
    related: [
      { to: "/chronos", label: "Chronos" },
      { to: "/grocery", label: "Grocery Packs" },
    ],
  },
} as const satisfies Record<string, ToolContextNote>;

export type ToolContextSlug = keyof typeof toolContexts;
