/** Below-the-tool notes. The tool itself stays above this copy. */
export type HubPath = "/currensee" | "/chronos" | "/finance-friend" | "/grocery" | "/float";

export type ToolContextNote = {
  steps: [string, string, string];
  data: string;
  related: { to: HubPath; label: string }[];
};

export const toolContexts = {
  currensee: {
    steps: [
      "Enter an amount and a pair. The converted figure uses the reference rate on the page.",
      "Read the freshness label. A stale or missing rate is labelled, and an old figure is not shown as new.",
      "Star a pair or save a conversion only if you want this browser to keep it.",
    ],
    data: "Fiat reference rates come from Frankfurter, crypto prices from CoinGecko, and supported NPR pairs from one Nepal Rastra Bank day. The amount you type is multiplied in the browser. Favourites, recent pairs and saved conversions use this browser's local storage. Blocked storage does not stop a conversion.",
    related: [
      { to: "/chronos", label: "Chronos" },
      { to: "/float", label: "Float" },
    ],
  },
  chronos: {
    steps: [
      "Pick a date, or use Previous day, Next day or Today.",
      "Read that civil day in the seven calendars on the page.",
      "Copy the readings or compare two dates. A calendar file is created only if you ask for one.",
    ],
    data: "Conversion runs in this browser. The selected date is placed in the page URL. The comparison date and date of birth stay in page memory for this visit and are not written to browser storage. Lunar and regional dates can differ from a local ruling.",
    related: [
      { to: "/currensee", label: "CurrenSee" },
      { to: "/grocery", label: "Grocery Packs" },
    ],
  },
  "my-finance-friend": {
    steps: [
      "Type one trade in plain words, or use an example.",
      "Check the action, ticker, quantity, price and date in the preview.",
      "Copy a CSV if you want the fields elsewhere. Leaving the page clears the preview.",
    ],
    data: "The parser runs in this browser. The typed line and up to five recent previews stay in page memory while the page is open. They are not sent to SkyCo and are not written to browser storage. SkyCo does not connect to a broker.",
    related: [
      { to: "/currensee", label: "CurrenSee" },
      { to: "/float", label: "Float" },
    ],
  },
  "grocery-packs": {
    steps: [
      "Choose a sample pack and a household size of two or four.",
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
    data: "The weekly figure is calculated in this browser from what you type. Guest mode writes those entries to local storage and does not encrypt them. A share link is Base64 URL-safe text, not encryption. Float does not connect to a bank or a BNPL account.",
    related: [
      { to: "/currensee", label: "CurrenSee" },
      { to: "/grocery", label: "Grocery Packs" },
    ],
  },
} as const satisfies Record<string, ToolContextNote>;

export type ToolContextSlug = keyof typeof toolContexts;
