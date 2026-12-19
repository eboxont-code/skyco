import {
  ArrowDown,
  Check,
  ArrowLeft,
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
import { StatusBadge } from "@/components/StatusBadge";
import { splitDirectory, type ResolvedProject, type ProjectIcon } from "@/lib/projects";

const toolIcons = {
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

  const ProjectIcon = project.slug === "float" ? Banknote : toolIcons[project.icon];

  return (
    <div className="flex min-h-screen flex-col bg-background" data-tool={project.slug}>
      <Navbar directory={directory} solid />
      <main
        id="main-content"
        tabIndex={-1}
        className="product-sections flex-1 pt-20 focus:outline-none"
      >
        <section className="product-hero border-b border-border py-12 sm:py-14">
          <div className="skyco-product">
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

              <div className="mt-3 flex min-w-0 items-center gap-3">
                <span className="tool-badge shrink-0" aria-hidden="true">
                  <ProjectIcon className="h-5 w-5" />
                </span>
                <h1 className="skyco-display min-w-0 text-foreground">{project.name}</h1>
              </div>
              <p className="skyco-lead mt-4 text-muted-foreground">{project.tagline}</p>
              <p className="mt-3 max-w-2xl text-base font-semibold leading-relaxed text-foreground">
                {intro}
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {headline}
              </p>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  id="product-hero-action"
                  href="#use"
                  onClick={() =>
                    requestAnimationFrame(() => document.getElementById("use")?.focus())
                  }
                  className="tool-cta inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
                >
                  Use {project.name}
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/support"
                  search={{ product: project.name }}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-border bg-card px-5 text-sm font-semibold text-sky-deep transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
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
            className="focus:outline-none scroll-mt-24 border-b border-border py-12 sm:py-14"
          >
            <div className="skyco-product">
              <h2 id="use-heading" className="sr-only">
                {experienceTitle ?? `Use ${project.name}`}
              </h2>
              <div className="skyco-preview-frame min-w-0 p-4 sm:p-6">{experience}</div>
            </div>
          </section>
        )}

        {after}
        <section className="skyco-section">
          <div className="skyco-container">
            <h2 className="skyco-heading text-foreground">What you get</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground shadow-[var(--shadow-elevate)]"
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
              <div className="mt-10 rounded-2xl border border-border bg-section-tint p-6">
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
                className="mt-16 border-t border-border pt-10"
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
                        <span className="skyco-card-title text-foreground">{p.name}</span>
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
    </div>
  );
}
