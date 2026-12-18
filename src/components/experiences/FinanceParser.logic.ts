export type Parsed = {
  action: string;
  quantity: number;
  ticker: string;
  price: number | null;
  when: string;
};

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
