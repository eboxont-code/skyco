import { useEffect, useId, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeftRight, Banknote, CalendarDays, ShoppingBasket, Wallet } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { parseHolding } from "@/components/experiences/FinanceParser.logic";
import { getRate, type RateResult } from "@/lib/rates.functions";
import type { ResolvedProject } from "@/lib/projects";

const PAIRS = [
  { from: "USD", to: "EUR", label: "USD to EUR" },
  { from: "AUD", to: "NPR", label: "AUD to NPR" },
] as const;

const SYSTEMS = [
  "Gregorian",
  "Bikram Sambat",
  "Hijri",
  "Hebrew",
  "Chinese",
  "Persian",
  "Indian Saka",
];

const GROCERY_SECTIONS = [
  { name: "Produce", count: 5 },
  { name: "Meat and fish", count: 2 },
  { name: "Dairy and chilled", count: 3 },
  { name: "Pantry", count: 5 },
];

const icons = {
  currensee: ArrowLeftRight,
  chronos: CalendarDays,
  "my-finance-friend": Wallet,
  "grocery-packs": ShoppingBasket,
  float: Banknote,
} as const;

function money(value: number, currency: string) {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "JPY" ? 0 : 2,
    }).format(value);
  } catch {
    return value.toLocaleString("en", { maximumFractionDigits: 2 });
  }
}

export function HeroShowcase({ tools }: { tools: ResolvedProject[] }) {
  const labelId = useId();
  const [active, setActive] = useState(tools[0]?.slug ?? "currensee");
  const current = tools.find((tool) => tool.slug === active) ?? tools[0];
  if (!current) return null;

  return (
    <div className="hero-stage min-w-0" data-tool={current.slug}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-panel min-w-0 overflow-hidden rounded-3xl p-4 sm:p-5">
        <div role="tablist" aria-labelledby={labelId} className="flex flex-wrap gap-2">
          <p id={labelId} className="sr-only">
            Preview a SkyCo tool
          </p>
          {tools.map((tool) => {
            const Icon = icons[tool.slug as keyof typeof icons] ?? ArrowLeftRight;
            const selected = tool.slug === current.slug;
            return (
              <button
                key={tool.slug}
                type="button"
                role="tab"
                id={`hero-tab-${tool.slug}`}
                aria-selected={selected}
                aria-controls={`hero-panel-${tool.slug}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tool.slug)}
                onKeyDown={(event) => {
                  const index = tools.findIndex((item) => item.slug === current.slug);
                  const next =
                    event.key === "ArrowRight"
                      ? (index + 1) % tools.length
                      : event.key === "ArrowLeft"
                        ? (index - 1 + tools.length) % tools.length
                        : -1;
                  if (next < 0) return;
                  event.preventDefault();
                  const slug = tools[next]?.slug;
                  if (!slug) return;
                  setActive(slug);
                  requestAnimationFrame(() => document.getElementById(`hero-tab-${slug}`)?.focus());
                }}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${selected ? "tool-cta" : "bg-background text-foreground"}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">{tool.name}</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`hero-panel-${current.slug}`}
          aria-labelledby={`hero-tab-${current.slug}`}
          className="mt-4 min-w-0"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] tool-ink">{current.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{current.tagline}</p>
          <div className="mt-4">
            {current.slug === "currensee" ? <RatePreview /> : null}
            {current.slug === "chronos" ? <DatePreview /> : null}
            {current.slug === "my-finance-friend" ? <TradePreview /> : null}
            {current.slug === "grocery-packs" ? <GroceryPreview /> : null}
            {current.slug === "float" ? <FloatPreview /> : null}
          </div>
        </div>

        <Link
          to={current.path ?? "/"}
          className="tool-cta mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full px-5 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Open {current.name}
        </Link>
      </div>
    </div>
  );
}

function RatePreview() {
  const [mounted, setMounted] = useState(false);
  const [pair, setPair] = useState<(typeof PAIRS)[number]>(PAIRS[0]);
  const [amount, setAmount] = useState("100");
  const fetchRate = useServerFn(getRate);
  useEffect(() => setMounted(true), []);
  const query = useQuery<RateResult>({
    queryKey: ["hero-rate", pair.from, pair.to],
    queryFn: () => fetchRate({ data: { from: pair.from, to: pair.to } }),
    enabled: mounted,
    staleTime: 60_000,
  });
  const parsed = Number(amount.replace(/,/g, ""));
  const valid = /^\d+(?:\.\d+)?$/.test(amount.replace(/,/g, "")) && parsed > 0;
  const converted = query.data && valid ? parsed * query.data.rate : null;

  return (
    <div>
      <label htmlFor="hero-amount" className="text-xs font-semibold text-muted-foreground">
        Amount
      </label>
      <input
        id="hero-amount"
        inputMode="decimal"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        className="mt-1 min-h-11 w-full rounded-xl border bg-background px-3 text-lg font-semibold tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {PAIRS.map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={option.label === pair.label}
            onClick={() => setPair(option)}
            className={`inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${option.label === pair.label ? "tool-cta" : "bg-background text-foreground"}`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p
        className="mt-4 text-3xl font-bold tabular-nums tracking-tight text-foreground"
        aria-live="polite"
      >
        {converted !== null
          ? money(converted, pair.to)
          : query.isError
            ? "Rate unavailable"
            : "Fetching"}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        {!mounted || (query.isFetching && !query.data) ? "Asking for the reference rate." : null}
        {query.isError
          ? "No reference rate just now. Open CurrenSee to try the full converter."
          : null}
        {query.data
          ? `${query.data.source} · ${query.data.asOf}${query.data.stale || query.data.approximate ? " · labelled, not a fresh market quote" : ""}`
          : null}
      </p>
    </div>
  );
}

function DatePreview() {
  const [day, setDay] = useState("");
  useEffect(() => {
    const now = new Date();
    const month = `${now.getMonth() + 1}`.padStart(2, "0");
    const date = `${now.getDate()}`.padStart(2, "0");
    setDay(`${now.getFullYear()}-${month}-${date}`);
  }, []);
  const label = day
    ? new Intl.DateTimeFormat("en", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(`${day}T12:00:00`))
    : "Choose a day";

  return (
    <div>
      <label htmlFor="hero-date" className="text-xs font-semibold text-muted-foreground">
        Gregorian day
      </label>
      <input
        id="hero-date"
        type="date"
        value={day}
        onChange={(event) => setDay(event.target.value)}
        className="mt-1 min-h-11 w-full rounded-xl border bg-background px-3 text-base font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <p className="mt-3 text-lg font-bold text-foreground">{label}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {SYSTEMS.map((system) => (
          <li
            key={system}
            className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-foreground"
          >
            {system}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted-foreground">
        Open Chronos to read this day in all seven.
      </p>
    </div>
  );
}

function TradePreview() {
  const [line, setLine] = useState("bought 50 shares of NVDA today at $145");
  const result = parseHolding(line);
  const parsed = result && !("status" in result) ? result : null;

  return (
    <div>
      <label htmlFor="hero-trade" className="text-xs font-semibold text-muted-foreground">
        Plain-English trade
      </label>
      <input
        id="hero-trade"
        value={line}
        onChange={(event) => setLine(event.target.value)}
        autoCapitalize="none"
        spellCheck={false}
        className="mt-1 min-h-11 w-full rounded-xl border bg-background px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      {parsed ? (
        <p className="mt-3 text-lg font-bold tabular-nums text-foreground">
          {parsed.action} {parsed.quantity} {parsed.ticker}
          {parsed.price !== null ? ` at ${money(parsed.price, "USD")}` : ""}
        </p>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">
          Enter one action, one ticker and one quantity.
        </p>
      )}
      <p className="mt-2 text-sm text-muted-foreground">Preview only. Nothing is saved.</p>
    </div>
  );
}

function GroceryPreview() {
  return (
    <div>
      <p className="text-sm font-semibold text-foreground">
        Easy Week sample, grouped by store section.
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {GROCERY_SECTIONS.map((section) => (
          <li key={section.name} className="rounded-xl bg-background px-3 py-2">
            <span className="block text-sm font-bold text-foreground">{section.name}</span>
            <span className="text-xs tabular-nums text-muted-foreground">
              {section.count} items
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FloatPreview() {
  const rows = [
    ["Wages", "Fortnightly", "$1,420"],
    ["Rent", "Weekly", "$620"],
    ["Afterpay", "Fortnightly", "$62"],
  ];
  return (
    <div>
      <p className="text-sm text-muted-foreground">Sample that opens on the Float page.</p>
      <ul className="mt-3 space-y-2">
        {rows.map(([name, cadence, amount]) => (
          <li
            key={name}
            className="flex items-center justify-between gap-3 rounded-xl bg-background px-3 py-2"
          >
            <span>
              <span className="block text-sm font-bold text-foreground">{name}</span>
              <span className="text-xs text-muted-foreground">{cadence}</span>
            </span>
            <span className="text-sm font-bold tabular-nums text-foreground">{amount}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted-foreground">
        Open Float to see what is left this week.
      </p>
    </div>
  );
}
