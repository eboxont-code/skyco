import { Button } from "@/components/ui/button";
import { tradePreviewCopy, tradePreviewState } from "@/lib/product-surface";
import { useRef, useState } from "react";

/**
 * The My Finance Friend entry step, running on skyco.online itself.
 * Type a holding in plain English and check the parsed preview. This demo does not save it.
 */
type Parsed = {
  action: string;
  quantity: number;
  ticker: string;
  price: number | null;
  when: string;
};

const EXAMPLES = [
  "bought 50 shares of NVDA today at $145",
  "sold 10 AAPL at 212.40 yesterday",
  "added 3 shares of VOO at $505",
];

export function FinanceParser() {
  const [text, setText] = useState(EXAMPLES[0] ?? "");
  const previewRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const [history, setHistory] = useState<Parsed[]>([]);
  const [savedStatus, setSavedStatus] = useState("");
  const result = parseHolding(text);
  const preview = tradePreviewState(text, result);
  const ambiguity = result && "status" in result ? result.message : null;
  const parsed = result && !("status" in result) ? result : null;
  const total = holdingTotal(history);

  return (
    <div className="tool-panel min-w-0 max-w-full p-5 sm:p-6">
      <label
        htmlFor="ff-input"
        className="text-sm font-bold uppercase tracking-wider text-sky-deep"
      >
        Type a holding
      </label>
      <div className="mt-3 block">
        <input
          id="ff-input"
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="bought 50 shares of NVDA today at $145"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="done"
          onKeyDown={(e) => {
            if (e.key === "Enter") previewRef.current?.focus();
          }}
          aria-describedby={ambiguity ? "parser-help parser-error" : "parser-help"}
          aria-invalid={text.trim().length > 0 && parsed === null}
          className="min-h-12 w-full min-w-0 rounded-xl border border-border bg-background px-3 text-base text-foreground outline-none focus:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>

      <button
        type="button"
        onClick={() => {
          setText("");
          inputRef.current?.focus();
        }}
        className="mt-3 min-h-11 rounded-full border border-sky-bright/30 px-4 text-xs font-semibold text-sky-deep focus-visible:ring-2 focus-visible:ring-ring"
      >
        Clear
      </button>
      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => setText(e)}
            aria-pressed={text === e}
            className="min-h-11 max-w-full rounded-full border border-border px-4 text-left text-xs font-semibold text-sky-deep transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {e}
          </button>
        ))}
      </div>

      <p className="sr-only" role="status">
        {parsed
          ? `${parsed.action} ${parsed.quantity} ${parsed.ticker}${parsed.price === null ? ", price not provided" : ` at $${parsed.price.toFixed(2)}`}, ${parsed.when.toLowerCase()}`
          : (ambiguity ?? (text.trim() ? "Trade not recognised" : "Field cleared"))}
      </p>
      <div
        ref={previewRef}
        tabIndex={-1}
        aria-label="Parsed preview"
        className="sheet-print focus-visible:ring-2 focus-visible:ring-ring mt-5 rounded-xl border border-border bg-muted p-4"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Parsed preview
        </p>
        {parsed ? (
          <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Field label="Side" value={parsed.action} />
            <Field label="Quantity" value={String(parsed.quantity)} numeric />
            <Field label="Ticker" value={parsed.ticker} />
            <Field
              label="Price"
              value={parsed.price === null ? "Not provided" : `$${parsed.price.toFixed(2)}`}
              numeric
            />
            <Field label="Date" value={parsed.when} />
            <Field
              label="Value"
              numeric
              value={
                parsed.price === null
                  ? "Not calculated"
                  : `$${(parsed.price * parsed.quantity).toLocaleString("en-US", {
                      maximumFractionDigits: 2,
                    })}`
              }
            />
          </dl>
        ) : preview === "empty" ? (
          <p role="status" className="status-unavailable mt-2 rounded-md border px-3 py-2 text-sm">
            {tradePreviewCopy.empty}
          </p>
        ) : (
          <p
            id="parser-error"
            role="alert"
            className={`mt-2 break-words rounded-md border px-3 py-2 text-sm ${preview === "ambiguous" ? "status-warning" : "status-error"}`}
          >
            {ambiguity ?? tradePreviewCopy.unrecognised}
          </p>
        )}
        {parsed ? (
          <p role="status" className="mt-3 text-sm text-foreground">
            Preview ready. {tradePreviewCopy.checkFields}
          </p>
        ) : null}
        <p className="print-only mt-3 text-sm">{tradePreviewCopy.pageMemory}</p>
      </div>
      <button
        type="button"
        disabled={!parsed}
        onClick={async () => {
          if (!parsed) return;
          const csv = `action,quantity,ticker,price,date,value\n${parsed.action},${parsed.quantity},${parsed.ticker},${parsed.price ?? ""},${parsed.when},${parsed.price === null ? "" : parsed.price * parsed.quantity}`;
          try {
            await navigator.clipboard.writeText(csv);
            setCopyStatus("CSV copied");
          } catch {
            setCopyStatus("Copy unavailable in this browser");
          }
        }}
        className="mt-3 min-h-11 rounded-full border border-sky-bright/30 px-4 text-xs font-semibold text-sky-deep focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
      >
        Copy as CSV
      </button>
      <span role="status" className="ml-3 text-xs text-muted-foreground">
        {copyStatus}
      </span>
      <Button
        variant="outline"
        className="mt-3 min-h-11"
        disabled={!parsed}
        onClick={() => {
          if (parsed) setHistory((previous) => [parsed, ...previous].slice(0, 5));
        }}
      >
        Keep in this session
      </Button>
      {history.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            onClick={async () => {
              const csv = [
                "ticker,quantity,price,side",
                ...history.map((h) => `${h.ticker},${h.quantity},${h.price ?? ""},${h.action}`),
              ].join("\n");
              try {
                await navigator.clipboard.writeText(csv);
                setSavedStatus(
                  `Copied ${history.length} saved ${history.length === 1 ? "holding" : "holdings"} as CSV`,
                );
              } catch {
                setSavedStatus("Copy unavailable in this browser");
              }
            }}
            className="min-h-11 rounded-full border border-sky-bright/30 px-4 text-xs font-semibold text-sky-deep focus-visible:ring-2 focus-visible:ring-ring"
          >
            Copy saved as CSV
          </button>
          <span role="status" className="ml-3 text-xs text-muted-foreground">
            {savedStatus}
          </span>
        </div>
      )}
      {history.length > 0 && (
        <Button
          variant="outline"
          className="mt-3 min-h-11"
          onClick={() => {
            if (window.confirm("Clear all saved holdings?")) {
              setHistory([]);
              setSavedStatus("Saved holdings cleared");
            }
          }}
        >
          Clear all
        </Button>
      )}
      {history.length > 0 && (
        <section aria-labelledby="history-heading" className="mt-4">
          <h3 id="history-heading" className="font-semibold text-foreground">
            Recent holdings
          </h3>
          <ul>
            {history.map((holding, index) => (
              <li
                key={index}
                className="flex flex-wrap items-center justify-between gap-2 text-sm text-foreground"
              >
                <span>
                  <span
                    className={`mr-2 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${holding.action === "Sell" ? "bg-muted text-foreground" : "bg-sky-ice text-sky-deep"}`}
                  >
                    {holding.action}
                  </span>
                  {holding.quantity} {holding.ticker}
                  {holding.price === null ? "" : ` at $${holding.price}`}
                </span>
                <Button
                  variant="ghost"
                  className="min-h-11"
                  aria-label={`Remove ${holding.quantity} ${holding.ticker} holding`}
                  onClick={() => setHistory((previous) => previous.filter((_, i) => i !== index))}
                >
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {history.length > 0 && (
        <p className="mt-3 text-sm font-semibold text-foreground">
          Total value:{" "}
          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(total)}
          {history.some((holding) => holding.price === null) && (
            <span className="block font-normal text-muted-foreground">
              Holdings without a price are not included.
            </span>
          )}
        </p>
      )}
      <Button
        variant="outline"
        className="no-print mt-3 min-h-11"
        disabled={!parsed}
        onClick={() => window.print()}
      >
        Print preview
      </Button>
      <p id="parser-help" className="mt-3 text-xs text-muted-foreground">
        {tradePreviewCopy.pageMemory} {tradePreviewCopy.checkFields}
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  numeric = false,
}: {
  label: string;
  value: string;
  numeric?: boolean;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-[11px] font-bold uppercase tracking-wider text-sky-deep">{label}</dt>
      <dd
        className={`mt-0.5 break-words text-sm font-semibold text-foreground ${numeric ? "tabular-nums" : ""}`}
      >
        {value}
      </dd>
    </div>
  );
}

export function holdingTotal(holdings: ReadonlyArray<Pick<Parsed, "quantity" | "price">>): number {
  return holdings.reduce((sum, holding) => sum + holding.quantity * (holding.price ?? 0), 0);
}

export function parseHolding(
  input: string,
): Parsed | { status: "ambiguous"; message: string } | null {
  const text = input.trim();
  if (!text) return null;

  const actions = [...text.matchAll(/\b(sold|sell|bought|buy|added|add)\b/gi)];
  const tickerTokens = new Set([
    ...[...text.matchAll(/\b(?:of|in)\s+([A-Za-z.]{1,6})\b/g)].map((match) =>
      match[1]?.toUpperCase(),
    ),
    ...[...text.matchAll(/\b([A-Z]{1,5}(?:\.[A-Z]{1,2})?)\b/g)]
      .map((match) => match[1])
      .filter(
        (token) =>
          token && !["BUY", "SELL", "ADD", "OF", "IN", "AT", "FOR", "TODAY"].includes(token),
      ),
  ]);
  // Price and explicit ISO date numbers are not quantities.
  const quantityText = text
    .replace(/\d{4}-\d{2}-\d{2}/g, "")
    .replace(/(?:\bat\b|@|\bfor\b)\s*\$?\s*(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)/gi, "");
  const quantities = [...quantityText.matchAll(/\d+(?:\.\d+)?/g)];
  if (
    actions.length > 1 ||
    tickerTokens.size > 1 ||
    quantities.length > 1 ||
    (/\btoday\b/i.test(text) && /\byesterday\b/i.test(text))
  ) {
    return {
      status: "ambiguous",
      message:
        "This line is ambiguous. Enter one trade with one action, quantity, ticker and date, then check it again.",
    };
  }

  const action = /\b(sold|sell)\b/i.test(text)
    ? "Sell"
    : /\b(bought|buy|added|add)\b/i.test(text)
      ? "Buy"
      : null;
  if (!action) return null;

  const qtyMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:shares?|units?)?/i);
  const quantity = qtyMatch ? Number(qtyMatch[1]) : NaN;
  if (!isFinite(quantity) || quantity <= 0) return null;

  const tickerMatch =
    text.match(/\b(?:of|in)\s+([A-Za-z.]{1,6})\b/) ?? text.match(/\b([A-Z]{1,5})\b/);
  const ticker = tickerMatch?.[1]?.toUpperCase();
  if (!ticker) return null;

  const priceMatch = text.match(
    /(?:\bat\b|@|\bfor\b)\s*\$?\s*(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)/i,
  );
  const price = priceMatch ? Number((priceMatch[1] ?? "").replace(/,/g, "")) : null;

  const when = /yesterday/i.test(text)
    ? "Yesterday"
    : /today/i.test(text)
      ? "Today"
      : "Today (assumed)";

  return { action, quantity, ticker, price, when };
}
