import {
  ArrowDown,
  Check,
  ArrowLeft,
  ArrowLeftRight,
  Banknote,
  CalendarDays,
  Wallet,
  ShoppingBasket,
  NotebookPen,
  Wrench,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { MobileActionBar } from "@/components/MobileActionBar";
import { StatusBadge } from "@/components/StatusBadge";
import { splitDirectory, type ResolvedProject, type ProjectIcon } from "@/lib/projects";

const toolIcons = {
  converter: ArrowLeftRight,
  calendar: CalendarDays,
  wallet: Wallet,
  grocery: ShoppingBasket,
  notes: NotebookPen,
  default: Wrench,
} satisfies Record<ProjectIcon, typeof Wrench>;

/**
 * One shared layout for every product page hosted on skyco.online/<product>.
 * The hub owns the page, the SEO and the product experience.
 */
export function ProductPage({
  slug,
  directory,
  headline,
  intro,
  points,
  experience,
  experienceTitle,
  after,
}: {
  after?: React.ReactNode;
  slug: string;
  directory: ResolvedProject[];
  headline: string;
  intro: string;
  points: string[];
  /** The product itself, running on this page. */
  experience?: React.ReactNode;
  experienceTitle?: string;
}) {
  const project = directory.find((p) => p.slug === slug) ?? splitDirectory(directory).live[0];
  const others = directory.filter((p) => p.live && p.slug !== slug);

  if (!project) return null;

  return (
    <div className="flex min-h-screen flex-col bg-background" data-tool={project.slug}>
      <Navbar directory={directory} solid />
      <main
        id="main-content"
        tabIndex={-1}
        className="product-sections flex-1 pt-20 focus:outline-none"
      >
        <section className="product-hero border-b border-border px-6 py-12 md:py-16">
          <div className="mx-auto max-w-4xl">
            <div>
              <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li>
                    <Link
                      to="/"
                      className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-sky-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link
                      to="/"
                      hash="tools"
                      className="inline-flex min-h-11 items-center text-sky-deep focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Products
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">{project.name}</li>
                </ol>
              </nav>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <StatusBadge tone={project.live ? "published" : "planned"} />
              </div>

              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {project.tagline}
              </p>

              <div className="mt-5 hidden flex-wrap items-center gap-3 sm:flex">
                <a
                  id="product-hero-action"
                  href="#use"
                  onClick={() =>
                    requestAnimationFrame(() => document.getElementById("use")?.focus())
                  }
                  className="tool-cta inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-sm font-bold shadow-glow-cyan transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Use {project.name} here
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/support"
                  search={{ product: project.name }}
                  className="inline-flex min-h-12 items-center rounded-full border border-sky-bright/40 px-6 text-sm font-semibold text-sky-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Ask a question
                </Link>
              </div>

              {project.account && (
                <p className="mt-3 text-xs text-muted-foreground">{project.account}</p>
              )}
            </div>
          </div>
        </section>

        {experience && (
          <section
            id="use"
            tabIndex={-1}
            aria-labelledby="use-heading"
            className="focus:outline-none scroll-mt-24 border-b border-sky-bright/15 px-6 py-12 md:py-16"
          >
            <div className="mx-auto max-w-4xl">
              <h2 id="use-heading" className="sr-only">
                {experienceTitle ?? `Use ${project.name}`}
              </h2>
              <div>{experience}</div>
            </div>
          </section>
        )}

        {after}
        <section className="px-6 py-12 md:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">What you get</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 rounded-2xl border border-sky-bright/20 bg-card p-5 text-sm leading-relaxed text-muted-foreground"
                >
                  <Check className="tool-ink mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/support"
              hash={`faq-${project.path?.slice(1) ?? slug}`}
              className="mt-5 inline-flex min-h-11 items-center rounded-sm font-semibold text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Questions about {project.name}
            </Link>

            {project.why && (
              <div className="mt-10 rounded-2xl border border-sky-bright/25 bg-sky-ice/50 p-6">
                <p className="text-sm font-bold text-foreground">Why I built it</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.why}</p>
                {project.example && (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.example}
                  </p>
                )}
              </div>
            )}

            {others.length > 0 && (
              <nav
                aria-label="Related SkyCo products"
                className="mt-16 border-t border-sky-bright/15 pt-10"
              >
                <h2 className="text-xl font-extrabold text-foreground">Other SkyCo tools</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Every product runs here in your browser.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {others.map((p) => {
                    const Icon = p.slug === "float" ? Banknote : toolIcons[p.icon];
                    return (
                      <Link
                        key={p.slug}
                        to={p.path ?? "/"}
                        data-tool={p.slug}
                        className="tool-card flex min-h-20 items-center gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <span className="tool-badge" aria-hidden="true">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="text-base font-bold text-foreground">{p.name}</span>
                      </Link>
                    );
                  })}
                </div>
                <Button asChild variant="outline" className="mt-6 min-h-11 text-sky-deep">
                  <Link to="/">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back to SkyCo hub
                  </Link>
                </Button>
              </nav>
            )}
          </div>
        </section>
      </main>
      <Footer directory={directory} />
      <MobileActionBar project={project} />
    </div>
  );
}
