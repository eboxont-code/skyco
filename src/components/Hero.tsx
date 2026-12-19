import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  ShoppingBasket,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { BRAND_PHILOSOPHY, BRAND_POSITIONING } from "@/lib/brand";

const products = [
  {
    number: "01",
    name: "Chronos",
    description: "One date, read across seven calendar systems.",
    href: "/chronos",
    icon: CalendarDays,
  },
  {
    number: "02",
    name: "Grocery Packs",
    description: "Practical shopping lists, already organised.",
    href: "/grocery",
    icon: ShoppingBasket,
  },
  {
    number: "03",
    name: "Float",
    description: "See what remains after pay, bills and instalments.",
    href: "/float",
    icon: Wallet,
  },
];

export function Hero() {
  return (
    <section
      aria-labelledby="home-heading"
      className="app-home-hero relative overflow-hidden px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-20"
    >
      <div className="app-home-hero__glow" aria-hidden="true" />
      <div className="skyco-container relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card/85 px-3 py-2 text-xs font-bold tracking-wide text-muted-foreground shadow-sm">
            <Sparkles className="h-4 w-4 shrink-0 text-sky-deep" aria-hidden="true" />
            <span>{BRAND_POSITIONING}</span>
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-sky-deep">
            {BRAND_PHILOSOPHY}
          </p>
          <h1
            id="home-heading"
            className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl"
          >
            Small tools.
            <br />
            <span className="text-sky-deep">Clear answers.</span>
            <br />
            Better everyday experiences.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A considered collection of digital tools for the everyday things that deserve to be
            simpler. Useful by design, clear about what they do, and ready when you need them.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#tools"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-sky-deep px-6 text-sm font-bold text-primary-foreground shadow-sm transition-colors hover:bg-sky-azure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-fit"
            >
              Explore the collection
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/about"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:justify-start"
            >
              Meet the studio
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul
            className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground"
            aria-label="Product access"
          >
            <li>Free to use</li>
            <li>No ads</li>
            <li>No account required</li>
          </ul>
        </div>

        <aside
          aria-label="The SkyCo collection"
          className="relative min-w-0 overflow-hidden rounded-[1.75rem] border border-border bg-card/90 p-4 shadow-lg sm:p-6"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
              The collection
            </p>
            <span className="rounded-full bg-section-tint px-3 py-1 text-xs font-bold text-sky-deep">
              03 / 03
            </span>
          </div>
          <div className="divide-y divide-border">
            {products.map((product) => {
              const Icon = product.icon;
              return (
                <Link
                  key={product.number}
                  to={product.href}
                  className="group flex min-w-0 items-center gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span className="w-7 shrink-0 text-xs font-bold tabular-nums text-muted-foreground">
                    {product.number}
                  </span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-section-tint text-sky-deep">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-foreground">{product.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {product.description}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
          <p className="mt-1 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            Three focused tools. Each built around one clear everyday job.
          </p>
        </aside>
      </div>
    </section>
  );
}
