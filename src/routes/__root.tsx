import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import appCss from "../styles.css?url";
import badge512 from "../assets/skyco-badge-512.webp";
import { reportClientError } from "../lib/error-reporting";
import { liveProjects } from "../lib/projects";
import { organizationScript } from "../lib/seo";
import { themeBootScript } from "../lib/theme";
import { MobileTabBar } from "@/components/MobileTabBar";

function NotFoundComponent() {
  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center bg-background px-4 py-16"
    >
      <div className="max-w-md text-center">
        <img src={badge512} alt="" width={96} height={96} className="mx-auto h-24 w-24" />
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-sky-deep">Error 404</p>
        <h1 className="mt-2 text-3xl font-extrabold text-foreground">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          That address does not match a page on SkyCo. Choose a tool or return to the hub:
        </p>
        <nav aria-label="Helpful links" className="mt-6">
          <ul className="grid gap-2 text-sm font-semibold">
            <li>
              <Link
                to="/"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-sky-deep px-6 text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Back to the SkyCo hub
              </Link>
            </li>
            {liveProjects.map((project) => (
              <li key={project.slug}>
                <Link
                  to={project.path ?? "/"}
                  className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {project.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="More SkyCo pages" className="mt-4 flex justify-center gap-4">
          {(["/about", "/faq", "/support"] as const).map((to) => (
            <Link
              key={to}
              to={to}
              className="inline-flex min-h-11 items-center text-sky-deep underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {to.slice(1)}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportClientError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-screen items-center justify-center bg-background px-4 py-16 focus:outline-none"
    >
      <div className="max-w-md text-center">
        <img src={badge512} alt="" width={96} height={96} className="mx-auto mb-6 h-24 w-24" />
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong loading this page. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Go home
          </a>
        </div>
      </div>
      <nav aria-label="SkyCo tools" className="mt-6 grid gap-2">
        {liveProjects.map((p) => (
          <Link
            key={p.slug}
            to={p.path ?? "/"}
            className="min-h-11 text-sky-deep underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            {p.name}
          </Link>
        ))}
      </nav>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    const notFound = matches.some(
      (m) => m.status === "notFound" || (m as { globalNotFound?: boolean }).globalNotFound,
    );
    const hasError = matches.some((m) => m.status === "error");
    const nfMeta = [
      { title: "Page not found | SkyCo" },
      { name: "robots", content: "noindex" },
      {
        name: "description",
        content:
          "This SkyCo page does not exist. Use the links to get back to the hub or one of the three tools.",
      },
      { property: "og:title", content: "Page not found | SkyCo" },
      {
        property: "og:description",
        content:
          "This SkyCo page does not exist. Use the links to get back to the hub or one of the three tools.",
      },
      { name: "twitter:title", content: "Page not found | SkyCo" },
      {
        name: "twitter:description",
        content:
          "This SkyCo page does not exist. Use the links to get back to the hub or one of the three tools.",
      },
      { property: "og:image", content: "https://skyco.online/og/not-found.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "SkyCo page not found" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://skyco.online/og/not-found.jpg" },
      { name: "twitter:image:alt", content: "SkyCo page not found" },
    ];
    const keyOf = (m: Record<string, unknown>) =>
      "title" in m ? "title" : String(m.name ?? m.property ?? "");
    const nfKeys = new Set(nfMeta.map(keyOf));
    const pick = <T extends Record<string, unknown>>(base: T[]) =>
      notFound
        ? [...base.filter((m) => !nfKeys.has(keyOf(m))), ...nfMeta]
        : hasError
          ? [...base, { name: "robots", content: "noindex" }]
          : base;
    return {
      meta: pick([
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "SkyCo | Small web tools for everyday life" },
        {
          name: "description",
          content:
            `SkyCo is a founder-led studio building focused web tools: ${liveProjects.map((p) => p.name).join(", ")}. Free to open, no account required.`.slice(
              0,
              158,
            ),
        },
        { name: "author", content: "SkyCo" },
        { name: "theme-color", content: "#fcfaf4" },
        { name: "apple-mobile-web-app-title", content: "SkyCo" },
        { name: "color-scheme", content: "light dark" },
        { property: "og:site_name", content: "SkyCo" },
        { property: "og:image", content: "https://skyco.online/og/home.jpg" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "SkyCo small web tools for everyday life" },
        { name: "twitter:image", content: "https://skyco.online/og/home.jpg" },
        { name: "twitter:image:alt", content: "SkyCo small web tools for everyday life" },
        { property: "og:title", content: "SkyCo | Small web tools for everyday life" },
        {
          property: "og:description",
          content: `A founder-led studio building focused web tools: ${liveProjects.map((p) => p.name).join(", ")}. All free to open.`,
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "SkyCo | Small web tools for everyday life" },
        {
          name: "twitter:description",
          content: `A founder-led studio building focused web tools: ${liveProjects.map((p) => p.name).join(", ")}. All free to open.`,
        },
      ]),
      links: [
        {
          rel: "stylesheet",
          href: appCss,
        },
        { rel: "icon", href: "/favicon.ico", sizes: "48x48 32x32 16x16" },
        { rel: "icon", href: "/icons/favicon-32.png", type: "image/png", sizes: "32x32" },
        { rel: "icon", href: "/icons/favicon-16.png", type: "image/png", sizes: "16x16" },
        { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "512x512" },
        { rel: "manifest", href: "/site.webmanifest" },
        { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png", sizes: "180x180" },
        {
          rel: "preload",
          as: "image",
          href: badge512,
          fetchPriority: "high",
        },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "SkyCo",
            url: "https://skyco.online",
          }),
        },
        organizationScript(liveProjects),
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <HeadContent />
      </head>
      <body className="app-body">
        <a
          href="#main-content"
          className="fixed left-3 top-3 z-[100] flex min-h-11 -translate-y-20 items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          Skip to main content
        </a>
        {children}
        <Scripts />
        <SpeedInsights />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Keep the outlet first so every file route can render inside the shared app shell. */}
      <Outlet />
      <MobileTabBar />
    </QueryClientProvider>
  );
}
