import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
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
        const status = args["status"] === "upcoming" || args["status"] === "all" ? args["status"] : "live";
        const rows =
          status === "all" ? directory : directory.filter((project) => (status === "live" ? project.live : !project.live));
        if (rows.length === 0) return text("No SkyCo products match that status.");
        return text(
          rows
            .map((project) => `${project.name} (${project.live ? "published route — not an uptime check" : "planned — not live yet"}): ${project.job ?? project.description}${project.live ? ` https://skyco.online${project.path ?? ""}` : ""}`)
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
          <h2 id="tools-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {countWord(liveProjects.length)} products. {countWord(liveProjects.length)} jobs.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Published means the tool has a page on skyco.online. It is not a live uptime light. Open the tool to see its own result.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {liveProjects.map((project) => {
            const shot = productShots[project.slug];
            const sourceNote = project.dataSources?.length
              ? `Rates load when you open it. Sources: ${project.dataSources.join(", ")}.`
              : "Runs in this browser. No external data feed.";
            return (
              <article key={project.slug} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card">
                {shot ? (
                  <img src={shot.src} srcSet={shot.srcSet} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" alt={shot.alt} width={1280} height={800} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center bg-muted text-4xl" role="img" aria-label={`${project.name} icon`}>{project.icon}</div>
                )}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <StatusBadge tone="published" />
                  <h3 id={`tool-name-${project.slug}`} className="mt-3 text-xl font-bold text-foreground">{project.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{project.job ?? project.tagline}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sourceNote}</p>
                  <Button asChild className="mt-5 min-h-12 w-full bg-sky-deep text-primary-foreground hover:bg-sky-azure">
                    <Link to={project.path ?? "/"}>Open {project.name} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  </Button>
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
