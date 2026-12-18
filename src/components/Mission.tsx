import { Link } from "@tanstack/react-router";
import { splitDirectory, type ResolvedProject } from "@/lib/projects";
import { countWord } from "@/lib/project-copy";

const pillars = [
  {
    title: "One job per product",
    description: "Each tool answers one question. It does not grow into a suite.",
  },
  {
    title: "Free, with no account",
    description: "The published tools open in the browser. Nothing asks for a card or a sign-up.",
  },
  {
    title: "Honest about data",
    description: "Optional notes stay in this browser. A missing rate is labelled, not invented.",
  },
];

export function Mission({ directory }: { directory: ResolvedProject[] }) {
  const liveCount = splitDirectory(directory).live.length;
  return (
    <section id="mission" aria-labelledby="mission-heading" className="px-6 py-12 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1.2fr] md:items-start">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">Philosophy</p>
          <h2
            id="mission-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Small tools, stated plainly
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            SkyCo is a founder-led studio. {countWord(liveCount)} tools are published: a currency
            reference, seven calendars, a trade sentence parser, ready shopping lists, and a weekly
            spendable amount. I add another only when one job is worth a whole product.
          </p>
          <div className="mt-6 flex flex-col gap-1 text-sm font-semibold sm:flex-row sm:flex-wrap sm:gap-x-4">
            <Link
              to="/about"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4"
            >
              About SkyCo
            </Link>
            <Link
              to="/security"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4"
            >
              How data is handled
            </Link>
            <Link
              to="/status"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4"
            >
              Product status
            </Link>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {pillars.map((pillar) => (
            <li key={pillar.title} className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-base font-bold text-foreground">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
