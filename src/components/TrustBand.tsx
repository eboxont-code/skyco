import { Link } from "@tanstack/react-router";
import { trustStrip, SUPPORT_EMAIL } from "@/lib/site-nav";

const facts = ["Free to open", "No account", "No ads", "Browser storage by default"];

export function TrustBand() {
  return (
    <section aria-labelledby="trust-heading" className="px-6 py-12 md:py-16">
      <div className="mx-auto max-w-6xl rounded-xl border border-border bg-card px-5 py-6 sm:px-8">
        <h2 id="trust-heading" className="text-xl font-bold text-foreground sm:text-2xl">
          What you can count on
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {facts.map((fact) => (
            <li
              key={fact}
              className="inline-flex min-h-11 items-center rounded-full border border-border bg-background px-4 text-sm font-semibold text-foreground"
            >
              {fact}
            </li>
          ))}
        </ul>
        <nav aria-label="Trust" className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
          {trustStrip.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-sky-deep underline underline-offset-4"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-sky-deep underline underline-offset-4"
          >
            {SUPPORT_EMAIL}
          </a>
        </nav>
      </div>
    </section>
  );
}
