import { ArrowDown, Sparkles } from "lucide-react";
import { BRAND_POSITIONING, BRAND_SHORT_DESCRIPTION } from "@/lib/brand";

export function Hero() {
  return (
    <section
      aria-labelledby="home-heading"
      className="app-home-hero relative overflow-hidden px-4 pb-7 pt-7 sm:px-6 sm:pb-10 sm:pt-10"
    >
      <div className="app-home-hero__glow" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
            {BRAND_POSITIONING}
          </div>
          <h1
            id="home-heading"
            className="mt-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            What do you need to get done?
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {BRAND_SHORT_DESCRIPTION}
          </p>
        </div>
        <a
          href="#tools"
          className="inline-flex min-h-12 w-fit shrink-0 items-center gap-2 rounded-full bg-sky-deep px-5 text-sm font-bold text-primary-foreground shadow-md transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Explore your tools
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
