import { ArrowUpRight, CalendarDays, ShoppingBasket, Wallet } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { splitDirectory, type ResolvedProject } from "@/lib/projects";
import { useWebMCPTools, text } from "@/lib/webmcp";

const tools = {
  chronos: { icon: CalendarDays, color: "chronos", verb: "Explore Chronos" },
  "grocery-packs": { icon: ShoppingBasket, color: "grocery-packs", verb: "Explore Grocery Packs" },
  float: { icon: Wallet, color: "float", verb: "Explore Float" },
} as const;

export function ToolsGrid({ directory }: { directory: ResolvedProject[] }) {
  const liveProjects = splitDirectory(directory).live;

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
    <section id="tools" aria-labelledby="tools-heading" className="px-4 py-14 sm:px-6 sm:py-20">
      <div className="skyco-container">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">
              The collection
            </p>
            <h2
              id="tools-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Three tools. Three everyday jobs.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Open the one that helps with what is in front of you. Each has a clear purpose and a
              working experience you can try below.
            </p>
          </div>
          <span className="inline-flex w-fit rounded-full border border-border bg-card px-3 py-2 text-xs font-bold text-muted-foreground">
            {String(liveProjects.length).padStart(2, "0")} published tools
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {liveProjects.map((project, index) => {
            const definition = tools[project.slug as keyof typeof tools];
            const Icon = definition?.icon ?? CalendarDays;
            const label = project.slug === "grocery-packs" ? "Grocery Packs" : project.name;
            return (
              <Link
                key={project.slug}
                to={project.path ?? "/"}
                data-tool={project.slug}
                className="app-tool-card group flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold tabular-nums tracking-[0.16em] text-muted-foreground">
                    0{index + 1} / 03
                  </span>
                  <span className="tool-badge app-tool-card__icon shrink-0" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="mt-4 min-w-0">
                  <ProductPreview slug={project.slug} />
                </div>
                <div className="mt-5 flex flex-1 flex-col">
                  <h3 className="text-xl font-bold text-foreground">{label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.job ?? project.tagline}
                  </p>
                  <span className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-sky-deep">
                    {definition?.verb ?? "Explore product"}
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProductPreview({ slug }: { slug: string }) {
  if (slug === "chronos") {
    return (
      <div
        aria-hidden="true"
        className="min-h-36 rounded-2xl border border-border bg-section-tint p-4"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          One date / seven readings
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            "Gregorian",
            "Bikram Sambat",
            "Hijri",
            "Hebrew",
            "Chinese",
            "Persian",
            "Indian Saka",
          ].map((name) => (
            <span
              key={name}
              className="rounded-lg border border-border bg-card px-2 py-2 text-xs font-semibold text-foreground"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (slug === "grocery-packs") {
    return (
      <div
        aria-hidden="true"
        className="min-h-36 rounded-2xl border border-border bg-section-tint p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Easy Week / sample list
          </p>
          <ShoppingBasket className="h-4 w-4 text-sky-deep" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {["Produce", "Meat and fish", "Dairy and chilled", "Pantry"].map((name) => (
            <span
              key={name}
              className="flex min-h-10 items-center gap-2 rounded-lg border border-border bg-card px-2 text-xs font-semibold text-foreground"
            >
              <span className="h-2 w-2 rounded-full bg-sky-deep" />
              {name}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="min-h-36 rounded-2xl border border-border bg-section-tint p-4"
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
        A clearer spending picture
      </p>
      <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="rounded-xl border border-border bg-card p-3 text-center">
          <p className="text-xs font-semibold text-foreground">Pay in</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Income</p>
        </div>
        <span className="text-sm font-bold text-muted-foreground">−</span>
        <div className="rounded-xl border border-border bg-card p-3 text-center">
          <p className="text-xs font-semibold text-foreground">Money out</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Bills + instalments</p>
        </div>
      </div>
      <div className="mt-2 rounded-xl bg-card px-3 py-2 text-center text-xs font-bold text-sky-deep">
        Available to spend
      </div>
    </div>
  );
}
