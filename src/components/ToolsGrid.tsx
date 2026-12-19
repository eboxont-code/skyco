import { ArrowUpRight, CalendarDays, ShoppingBasket, Wallet } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { splitDirectory, type ResolvedProject } from "@/lib/projects";
import { useWebMCPTools, text } from "@/lib/webmcp";

const tools = {
  chronos: { icon: CalendarDays, color: "chronos", verb: "Open calendar" },
  "grocery-packs": { icon: ShoppingBasket, color: "grocery-packs", verb: "Open shopping list" },
  float: { icon: Wallet, color: "float", verb: "Open spending planner" },
} as const;

export function ToolsGrid({ directory }: { directory: ResolvedProject[] }) {
  const { live: liveProjects, upcoming: upcomingProjects } = splitDirectory(directory);

  useWebMCPTools([
    {
      name: "list_skyco_products",
      description:
        "List the three available SkyCo tools with their purpose and published route. Published means the route exists, not that continuous uptime is monitored.",
      inputSchema: {
        type: "object",
        properties: {
          status: {
            type: "string",
            enum: ["live", "upcoming", "all"],
            description: "Filter by product status. Defaults to live.",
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
        if (rows.length === 0) return text("No SkyCo tools match that status.");
        return text(
          rows
            .map(
              (project) =>
                `${project.name} (${project.live ? "published route" : "planned — not live yet"}): ${project.job ?? project.description}${project.live ? ` https://skyco.online${project.path ?? ""}` : ""}`,
            )
            .join("\n"),
        );
      },
    },
  ]);

  return (
    <section id="tools" aria-labelledby="tools-heading" className="px-4 pb-7 pt-2 sm:px-6 sm:pb-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-deep">
              Your toolkit
            </p>
            <h2
              id="tools-heading"
              className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              Pick up where you need
            </h2>
          </div>
          <span className="hidden rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground sm:inline-flex">
            {liveProjects.length} tools
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
          {liveProjects.map((project) => {
            const definition = tools[project.slug as keyof typeof tools];
            const Icon = definition?.icon ?? CalendarDays;
            return (
              <Link
                key={project.slug}
                to={project.path ?? "/"}
                data-tool={project.slug}
                aria-labelledby={`tool-name-${project.slug}`}
                className="app-tool-card group flex min-h-36 min-w-0 items-center gap-4 rounded-2xl border border-border bg-card p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-h-40 sm:p-5"
              >
                <span className="app-tool-card__icon tool-badge shrink-0" aria-hidden="true">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    id={`tool-name-${project.slug}`}
                    className="block text-lg font-bold text-foreground"
                  >
                    {project.name}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {project.job ?? project.tagline}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-sky-deep">
                    {definition?.verb ?? "Open tool"}
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        {upcomingProjects.length > 0 && (
          <p className="mt-5 text-sm text-muted-foreground">
            More on the way: {upcomingProjects.map((project) => project.name).join(", ")}.
          </p>
        )}
      </div>
    </section>
  );
}
