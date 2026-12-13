import { Link } from "@tanstack/react-router";
import { toolContexts, type ToolContextSlug } from "@/lib/tool-context";

/** Sits after the tool so the primary control stays first on the page. */
export function UtilityContext({ slug }: { slug: ToolContextSlug }) {
  const note = toolContexts[slug];
  const headingId = `${slug}-context`;
  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-4xl px-6 py-12">
      <h2 id={headingId} className="text-2xl font-extrabold tracking-tight text-foreground">
        Before you rely on it
      </h2>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
        {note.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h3 className="mt-8 text-base font-bold text-foreground">Where the data stays</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{note.data}</p>
      <h3 className="mt-8 text-base font-bold text-foreground">Related SkyCo tools</h3>
      <ul className="mt-2 flex flex-wrap gap-x-4">
        {note.related.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className="inline-flex min-h-11 items-center font-semibold text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
