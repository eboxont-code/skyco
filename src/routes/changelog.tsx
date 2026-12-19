import { shareMeta, breadcrumbScript, pageScript } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { changelog, formatDate } from "@/lib/changelog";
import { BRAND_SHORT_DESCRIPTION } from "@/lib/brand";

export const Route = createFileRoute("/changelog")({
  head: () => ({
    meta: [
      { title: "What's new at SkyCo: changelog and updates" },
      {
        name: "description",
        content:
          "Releases, improvements and fixes across SkyCo. Only changes that actually shipped, with the date they went out.",
      },
      { property: "og:title", content: "What's new at SkyCo: changelog and updates" },
      {
        property: "og:description",
        content: "Releases, improvements and fixes across SkyCo, with the date they shipped.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://skyco.online/changelog" },
      ...shareMeta("changelog", "SkyCo Changelog page share card"),
      { name: "twitter:title", content: "What's new at SkyCo: changelog and updates" },
      {
        name: "twitter:description",
        content: "Releases, improvements and fixes across SkyCo, with the date they shipped.",
      },
    ],
    links: [{ rel: "canonical", href: "https://skyco.online/changelog" }],
    scripts: [
      breadcrumbScript([{ name: "Changelog", path: "/changelog" }]),
      pageScript(
        "WebPage",
        "SkyCo Changelog",
        "/changelog",
        `${BRAND_SHORT_DESCRIPTION} The changelog records releases, improvements and fixes that have shipped.`,
      ),
    ],
  }),
  component: ChangelogPage,
});

const tagStyle: Record<string, string> = {
  Launch: "bg-sky-deep text-white",
  Improvement: "bg-sky-ice text-sky-deep",
  Fix: "bg-muted text-muted-foreground",
};

function ChangelogPage() {
  const months = [...new Set(changelog.map((entry) => entry.date.slice(0, 7)))];
  return (
    <PageShell
      eyebrow="Changelog"
      title="What's new"
      intro="Everything listed here shipped on the date shown. This log starts with the site rebuild, so earlier product launches are not backdated into it."
    >
      <nav aria-label="Jump to release" className="mb-8">
        <p className="font-semibold text-foreground">Jump to</p>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          {changelog.map((entry) => (
            <li key={entry.date + entry.title}>
              <a
                href={`#change-${entry.date}`}
                className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring"
              >
                {formatDate(entry.date)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {months.map((month) => (
        <section key={month} aria-labelledby={`month-${month}`} className="mb-8">
          <h2
            id={`month-${month}`}
            className="mb-4 scroll-mt-24 text-2xl font-bold text-foreground"
          >
            {new Intl.DateTimeFormat("en-GB", {
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            }).format(new Date(`${month}-01T00:00:00Z`))}
          </h2>
          <ol className="space-y-6">
            {changelog
              .filter((entry) => entry.date.startsWith(month))
              .map((entry) => (
                <li
                  key={entry.date + entry.title}
                  className="rounded-2xl border border-sky-bright/25 bg-card p-5 shadow-lg sm:p-6"
                >
                  <article id={`change-${entry.date}`} className="scroll-mt-24">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          tagStyle[entry.tag] ?? tagStyle["Improvement"]
                        }`}
                      >
                        {entry.tag}
                      </span>
                      <time
                        dateTime={entry.date}
                        className="text-xs font-semibold text-muted-foreground"
                      >
                        {formatDate(entry.date)}
                      </time>
                    </div>
                    <h2 className="mt-3 text-lg font-bold text-foreground">{entry.title}</h2>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                      {entry.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
          </ol>
        </section>
      ))}

      <p className="mt-8 text-sm text-muted-foreground">
        Want something added to a product?{" "}
        <Link to="/support" className="font-semibold text-sky-deep underline underline-offset-2">
          Tell me what would help
        </Link>
        .
      </p>
    </PageShell>
  );
}
