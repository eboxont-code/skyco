import { ArrowRight } from "lucide-react";
import { HeroShowcase } from "@/components/HeroShowcase";
import { entryHref, splitDirectory, type ResolvedProject } from "@/lib/projects";
import { countWord } from "@/lib/project-copy";

export function Hero({ directory }: { directory: ResolvedProject[] }) {
  const live = splitDirectory(directory).live;
  const featured = live.find((project) => project.slug === "currensee");

  return (
    <section
      aria-labelledby="home-heading"
      className="relative overflow-hidden bg-hero-gradient px-6 pt-24 pb-12 md:pt-32 md:pb-20"
    >
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="min-w-0 break-words text-center lg:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">
            As Above, So Below
          </p>
          <h1 id="home-heading" className="mt-3 font-extrabold text-foreground">
            Clear answers for an ordinary day.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            {countWord(live.length)} free tools. One job each. Open one, get the result, and leave.
            No account and no ads.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            {featured && (
              <a
                href={entryHref(featured)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sky-deep px-7 text-base font-semibold text-primary-foreground shadow-glow-cyan transition-colors hover:bg-sky-azure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Open CurrenSee
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href="#tools"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-card px-7 text-base font-semibold text-foreground shadow-[var(--shadow-elevate)] transition-colors hover:bg-section-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              See the tools
            </a>
          </div>
        </div>
        <HeroShowcase tools={live} />
      </div>
    </section>
  );
}
