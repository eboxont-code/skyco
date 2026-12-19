import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { trustStrip, SUPPORT_EMAIL } from "@/lib/site-nav";
import { dataStorageAnswer } from "@/lib/shell-copy";

const facts = ["Free to use", "No ads", "No account required", "Storage explained per tool"];

export function TrustBand() {
  return (
    <section
      id="privacy-trust"
      aria-labelledby="trust-heading"
      className="px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="skyco-container overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm">
        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:p-10">
          <div className="min-w-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-section-tint text-sky-deep">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">
              Privacy and trust
            </p>
            <h2
              id="trust-heading"
              className="mt-3 max-w-xl text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              Clear about what happens to your data.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {dataStorageAnswer}
            </p>
            <nav
              aria-label="Privacy and trust information"
              className="mt-5 flex flex-wrap gap-x-5 gap-y-2"
            >
              {trustStrip.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-sky-deep underline underline-offset-4"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
              <a
                href={"mailto:" + SUPPORT_EMAIL}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-sky-deep underline underline-offset-4"
              >
                Contact SkyCo
              </a>
            </nav>
          </div>
          <div className="flex min-w-0 flex-col justify-center rounded-2xl bg-section-tint p-5 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              The essentials
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {facts.map((fact) => (
                <li
                  key={fact}
                  className="flex min-h-11 items-center gap-3 text-sm font-semibold text-foreground"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-card text-sky-deep">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
