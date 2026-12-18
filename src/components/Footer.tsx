import { Heart } from "lucide-react";
import { changelog, formatDate } from "@/lib/changelog";
import { Link } from "@tanstack/react-router";
import badge from "@/assets/skyco-badge-96.webp";
import { fallbackDirectory, splitDirectory, type ResolvedProject } from "@/lib/projects";
import { footerCompanyLinks, footerHelpLinks, trustStrip, SUPPORT_EMAIL } from "@/lib/site-nav";

export function Footer({ directory = fallbackDirectory }: { directory?: ResolvedProject[] }) {
  const liveProjects = splitDirectory(directory).live;

  return (
    <footer className="border-t border-sky-bright/20 bg-footer-surface px-6 py-14">
      <div className="mx-auto max-w-6xl break-words [overflow-wrap:anywhere]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <div className="flex items-center gap-2 text-foreground">
              <img
                src={badge}
                alt=""
                aria-hidden="true"
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
                className="h-8 w-8 rounded-full"
              />
              <span className="text-sm font-extrabold">
                Sky<span className="text-sky-bright">Co</span>
              </span>
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-sky-deep">
              As Above, So Below
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Small, focused web tools. One job each, free to open, no clutter.
            </p>
          </div>

          <nav aria-label="SkyCo products">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-deep">Products</p>
            <ul className="mt-3 space-y-2">
              {liveProjects.map((project) => (
                <li key={project.slug}>
                  <Link
                    to={project.path ?? "/"}
                    className="inline-flex min-h-11 min-w-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Currency shortcuts">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-deep">
              Currency shortcuts
            </p>
            <ul className="mt-3 space-y-2">
              {(
                [
                  ["aud-to-npr", "AUD to NPR"],
                  ["usd-to-npr", "USD to NPR"],
                  ["npr-to-inr", "NPR to INR"],
                  ["aud-to-inr", "AUD to INR"],
                  ["usd-to-aud", "USD to AUD"],
                ] as const
              ).map(([slug, label]) => (
                <li key={slug}>
                  <Link
                    to="/currensee/$pair"
                    params={{ pair: slug }}
                    className="inline-flex min-h-11 min-w-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/currensee/rates"
                  className="inline-flex min-h-11 min-w-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  All NPR rates today
                </Link>
              </li>
              <li>
                <Link
                  to="/guides/sending-money-to-nepal-from-australia"
                  className="inline-flex min-h-11 min-w-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Sending money to Nepal
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-deep">Company</p>
            <ul className="mt-3 space-y-2">
              {changelog[0] && (
                <li>
                  <Link
                    to="/changelog"
                    className="inline-flex min-h-11 flex-wrap items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    What's new{" "}
                    <time dateTime={changelog[0].date} className="text-xs">
                      {formatDate(changelog[0].date)}
                    </time>
                  </Link>
                </li>
              )}
              {footerCompanyLinks
                .filter((l) => l.to !== "/changelog")
                .map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="inline-flex min-h-11 min-w-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <nav aria-label="Help">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-deep">Help</p>
            <ul className="mt-3 space-y-2">
              {footerHelpLinks
                .filter((l) => !["/privacy", "/terms", "/security"].includes(l.to))
                .map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="inline-flex min-h-11 min-w-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              <li>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="inline-flex min-h-11 min-w-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/skyco.online/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 min-w-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-sky-bright/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">SkyCo</span>
            {trustStrip
              .filter((l) => l.to !== "/support")
              .map((l) => (
                <span key={l.to} className="flex items-center gap-2">
                  <span aria-hidden="true">&middot;</span>
                  <Link
                    to={l.to}
                    className="inline-flex min-h-11 min-w-11 items-center transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {l.label}
                  </Link>
                </span>
              ))}
          </p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} SkyCo. Made with
            <Heart className="h-3 w-3 fill-sky-bright text-sky-bright" aria-hidden="true" />
            <span className="sr-only">love</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
