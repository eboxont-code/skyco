import { Link } from "@tanstack/react-router";
import { splitDirectory, type ResolvedProject } from "@/lib/projects";
import { BRAND_PROMISE } from "@/lib/brand";

const pillars = [
  {
    number: "01",
    title: "Focused by purpose",
    description:
      "Each product is built around one everyday job, not another sprawling platform to manage.",
  },
  {
    number: "02",
    title: "Useful from the first visit",
    description:
      "Open the tools in your browser. No account or setup ritual stands between you and the task.",
  },
  {
    number: "03",
    title: "Honest about the details",
    description:
      "Capabilities, limitations and data handling are explained plainly, so you know what to expect.",
  },
];

export function Mission({ directory }: { directory: ResolvedProject[] }) {
  const liveCount = splitDirectory(directory).live.length;

  return (
    <section
      id="why-skyco"
      aria-labelledby="why-skyco-heading"
      className="px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="skyco-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">Why SkyCo</p>
          <h2
            id="why-skyco-heading"
            className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Useful by design. Focused by choice.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {BRAND_PROMISE}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Today, that means {liveCount} published tools: Chronos for calendar dates, Grocery Packs
            for shopping lists, and Float for planning what remains after pay and bills.
          </p>
          <nav
            aria-label="More about SkyCo"
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold"
          >
            <Link
              to="/about"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4"
            >
              About the studio
            </Link>
            <Link
              to="/security"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4"
            >
              How data is handled
            </Link>
          </nav>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <p className="text-xs font-bold tabular-nums text-sky-deep">{pillar.number}</p>
              <h3 className="mt-5 text-base font-bold text-foreground">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
