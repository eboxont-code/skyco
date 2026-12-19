import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { BRAND_PHILOSOPHY, BRAND_PHILOSOPHY_MEANING, BRAND_SHORT_DESCRIPTION } from "@/lib/brand";

export function AboutStudio() {
  return (
    <section
      id="about-studio"
      aria-labelledby="about-studio-heading"
      className="px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="skyco-container grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">
            About the studio
          </p>
          <h2
            id="about-studio-heading"
            className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Independent software, considered from the details up.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {BRAND_SHORT_DESCRIPTION}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            The studio is built around a simple principle: the care behind the bigger idea should
            show up in the details, from clear language and useful decisions to honest limitations
            and thoughtful execution.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:bg-section-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            More about SkyCo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <aside className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-6 shadow-sm sm:p-9">
          <div
            className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-sky-bright/10 blur-3xl"
            aria-hidden="true"
          />
          <Sparkles className="h-5 w-5 text-sky-deep" aria-hidden="true" />
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            The studio philosophy
          </p>
          <p className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {BRAND_PHILOSOPHY}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {BRAND_PHILOSOPHY_MEANING}
          </p>
        </aside>
      </div>
    </section>
  );
}
