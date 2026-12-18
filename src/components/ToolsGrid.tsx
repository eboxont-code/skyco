import {
  ArrowLeftRight,
  ArrowRight,
  Banknote,
  CalendarDays,
  ShoppingBasket,
  Wallet,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { splitDirectory, type ResolvedProject } from "@/lib/projects";
import { countWord } from "@/lib/project-copy";
import { productShots } from "@/lib/product-shots";
import { useWebMCPTools, text } from "@/lib/webmcp";

export function ToolsGrid({ directory }: { directory: ResolvedProject[] }) {
  const { live: liveProjects, upcoming: upcomingProjects } = splitDirectory(directory);

  useWebMCPTools([
    {
      name: "list_skyco_products",
      description:
        "List SkyCo products with their name, what they do, published status and URL. Published means the route exists. It is not a continuous uptime check.",
      inputSchema: {
        type: "object",
        properties: {
          status: {
            type: "string",
            enum: ["live", "upcoming", "all"],
            description: "Filter by product status. Defaults to live (published routes).",
          },
        },
        required: [],
        additionalProperties: false,
      },
      execute: async (args) => {
        const status =
          args["status"] === "upcoming" || args["status"] === "all" ? args["status"] : "live";
        const rows =
          status === "all"
            ? directory
            : directory.filter((project) => (status === "live" ? project.live : !project.live));
        if (rows.length === 0) return text("No SkyCo products match that status.");
        return text(
          rows
            .map(
              (project) =>
                `${project.name} (${project.live ? "published route — not an uptime check" : "planned — not live yet"}): ${project.job ?? project.description}${project.live ? ` https://skyco.online${project.path ?? ""}` : ""}`,
            )
            .join("\n"),
        );
      },
    },
  ]);

  return (
    <section id="tools" aria-labelledby="tools-heading" className="px-6 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">The tools</p>
          <h2
            id="tools-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Pick a job. Get the answer.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {countWord(liveProjects.length)} tools, each on this site. Open one and the result is on
            the page.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-6">
          {liveProjects.map((project) => {
            const shot = productShots[project.slug];
            const featured = project.slug === "currensee" || project.slug === "chronos";
            const Icon =
              project.slug === "float"
                ? Banknote
                : project.slug === "chronos"
                  ? CalendarDays
                  : project.slug === "grocery-packs"
                    ? ShoppingBasket
                    : project.slug === "my-finance-friend"
                      ? Wallet
                      : ArrowLeftRight;
            const sourceNote = project.dataSources?.length
              ? `Reference sources: ${project.dataSources.join(", ")}.`
              : "Runs in this browser.";
            return (
              <article
                key={project.slug}
                data-tool={project.slug}
                className={`tool-card flex min-w-0 flex-col overflow-hidden rounded-2xl ${featured ? "lg:col-span-3" : "lg:col-span-2"}`}
              >
                <span className="tool-accent-bar" aria-hidden="true" />
                <div className={`flex min-w-0 flex-1 flex-col ${featured ? "lg:flex-row" : ""}`}>
                  {shot ? (
                    <img
                      src={shot.src}
                      srcSet={shot.srcSet}
                      sizes={
                        featured
                          ? "(max-width: 1024px) 100vw, 360px"
                          : "(max-width: 1024px) 100vw, 280px"
                      }
                      alt={shot.alt}
                      width={1280}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className={`aspect-[16/10] w-full object-cover object-top ${featured ? "lg:aspect-auto lg:w-[46%]" : ""}`}
                    />
                  ) : (
                    <div
                      className="flex aspect-[16/10] items-center justify-center bg-muted text-4xl"
                      role="img"
                      aria-label={`${project.name} icon`}
                    >
                      {project.icon}
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <span className="tool-badge" aria-hidden="true">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3
                      id={`tool-name-${project.slug}`}
                      className="mt-3 text-xl font-bold text-foreground"
                    >
                      {project.name}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                      {project.job ?? project.tagline}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {sourceNote}
                    </p>
                    <Link
                      to={project.path ?? "/"}
                      className="tool-cta mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      Open {project.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {upcomingProjects.length > 0 && (
          <p className="mt-6 text-sm text-muted-foreground">
            Planned — not live yet: {upcomingProjects.map((project) => project.name).join(", ")}.
          </p>
        )}
      </div>
    </section>
  );
}
