import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import badge from "@/assets/skyco-badge-512.webp";
import badge192 from "@/assets/skyco-badge-192.webp";
import badge256 from "@/assets/skyco-badge-256.webp";
import badge384 from "@/assets/skyco-badge-384.webp";
import { entryHref, splitDirectory, type ResolvedProject } from "@/lib/projects";
import { countWord } from "@/lib/project-copy";
import { SUPPORT_EMAIL } from "@/lib/site-nav";

export function Hero({ directory }: { directory: ResolvedProject[] }) {
  const live = splitDirectory(directory).live;
  const featured = live.find((project) => project.slug === "currensee");

  return (
    <section aria-labelledby="home-heading" className="relative overflow-hidden bg-hero-gradient px-6 pt-24 pb-10 md:pt-32 md:pb-16">
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div className="min-w-0 break-words text-center md:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">As Above, So Below</p>
          <h1 id="home-heading" className="mt-3 text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
            {countWord(live.length)} free tools. One job each.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg md:mx-0 mx-auto">
            SkyCo is a founder-led studio. Open a tool, get the answer, and leave. No account, no ads, and no sign-up wall.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <a
              href="#tools"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sky-deep px-7 text-base font-semibold text-primary-foreground transition-colors hover:bg-sky-azure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              See the {countWord(live.length).toLowerCase()} tools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {featured && (
              <a
                href={entryHref(featured)}
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-sky-deep/30 bg-card px-7 text-base font-semibold text-sky-deep transition-colors hover:bg-section-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Open CurrenSee
              </a>
            )}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Reference rates show their source and time inside CurrenSee.
          </p>
          <p className="mt-1 flex flex-wrap items-center justify-center gap-x-4 md:justify-start">
            <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex min-h-11 items-center font-semibold text-sky-deep underline underline-offset-4">
              {SUPPORT_EMAIL}
            </a>
            <Link to="/" hash="mission" className="inline-flex min-h-11 items-center rounded-sm font-semibold text-sky-deep underline underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              How SkyCo works
            </Link>
          </p>
        </div>
        <div className="relative flex justify-center md:justify-end">
          <img
            src={badge}
            srcSet={`${badge192} 192w, ${badge256} 256w, ${badge384} 384w, ${badge} 512w`}
            sizes="(max-width: 640px) 128px, 220px"
            alt="SkyCo brand mark: a bird inside a blue ring"
            width={512}
            height={512}
            fetchPriority="high"
            decoding="async"
            className="w-32 min-[641px]:w-56"
          />
        </div>
      </div>
    </section>
  );
}
