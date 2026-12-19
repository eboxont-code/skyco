import { shareMeta, breadcrumbScript, pageScript } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose, Callout } from "@/components/PageShell";

const UPDATED = "19 December 2026";
const tools = [
  {
    name: "Chronos",
    device:
      "Calendar readings and age/day calculations run in the browser. The selected date is reflected in the page URL; comparison and date-of-birth inputs remain in page memory.",
    server:
      "Core calendar calculations do not send entered dates to a calculation service. Calendar downloads are created in your browser.",
    external: "No external calendar provider is used for the core calculation.",
  },
  {
    name: "SkyCo Grocery Packs",
    device:
      "Checked items and household size can be stored in this browser. Storage is optional; the list remains usable for the current visit when browser storage is blocked.",
    server: "The grocery list experience does not submit list content to a SkyCo server.",
    external: "No third-party data provider is used for the in-page list.",
  },
  {
    name: "Float",
    device:
      "Figures stay in page memory until you explicitly choose guest mode, which stores them in this browser's local storage. This storage is not application-level encrypted or cloud synced.",
    server:
      "Planner calculations run locally. The optional waitlist sends the selected product, email and optional name to a server function. A share URL is created only after confirmation and contains Base64 URL-safe encoded planner data.",
    external:
      "Hosting and development providers handle the optional waitlist submission. Planner entries are not sent to those providers.",
  },
];

export const Route = createFileRoute("/security")({
  head: () => ({
    meta: [
      { title: "Security and Data Handling | SkyCo" },
      {
        name: "description",
        content:
          "How SkyCo's three tools handle data, what stays in your browser, what reaches a server and how to report a security issue.",
      },
      { property: "og:title", content: "Security and Data Handling | SkyCo" },
      {
        property: "og:description",
        content:
          "What stays in your browser, what reaches a server and how to report a security issue.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://skyco.online/security" },
      ...shareMeta("security", "SkyCo Security page share card"),
      { name: "twitter:title", content: "Security and Data Handling | SkyCo" },
      {
        name: "twitter:description",
        content: "How SkyCo's three tools handle data and how to report a security issue.",
      },
    ],
    links: [{ rel: "canonical", href: "https://skyco.online/security" }],
    scripts: [
      breadcrumbScript([{ name: "Security", path: "/security" }]),
      pageScript(
        "WebPage",
        "SkyCo Security",
        "/security",
        "Security and data handling for SkyCo's three browser-based tools.",
      ),
    ],
  }),
  component: SecurityPage,
});

function SecurityPage() {
  return (
    <PageShell
      eyebrow="Trust"
      title="Security and data handling"
      intro="A plain explanation of what each tool stores, what leaves your browser and what SkyCo does not collect."
      updated={UPDATED}
      wide
    >
      <Prose>
        <Callout title="The important boundary">
          SkyCo does not connect to a bank, broker or buy-now-pay-later account. It does not ask for
          financial institution credentials or card details, and it cannot move money.
        </Callout>
        <h2 id="what-each-tool-stores">What each tool stores</h2>
        <div className="mt-4 space-y-4">
          {tools.map((tool) => (
            <section key={tool.name} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="text-lg font-bold text-foreground">{tool.name}</h3>
              <dl className="mt-3 grid gap-4 text-sm leading-relaxed text-muted-foreground sm:grid-cols-3">
                <div>
                  <dt className="font-semibold text-foreground">In your browser</dt>
                  <dd className="mt-1">{tool.device}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-foreground">Server handling</dt>
                  <dd className="mt-1">{tool.server}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-foreground">Third parties</dt>
                  <dd className="mt-1">{tool.external}</dd>
                </div>
              </dl>
            </section>
          ))}
        </div>

        <h2 id="how-data-travels">How data travels</h2>
        <ul>
          <li>
            Site traffic is served over HTTPS, which encrypts traffic in transit between the browser
            and the site.
          </li>
          <li>
            Browser local storage and session storage are not application-level encryption. Anyone
            with access to the same browser profile or device may be able to access locally stored
            values.
          </li>
          <li>
            Chronos keeps the selected date in its URL. Float share links contain Base64 URL-safe
            encoded planner details after you confirm sharing. Base64 is not encryption; anyone with
            the link can decode and read those figures.
          </li>
          <li>
            Hosting infrastructure may process technical request details such as IP address, user
            agent, requested URL and timestamp. The active production host and its exact
            log-retention settings are not established by this repository review.
          </li>
          <li>
            Hosting and development providers receive the selected product, email address and
            optional name only when someone submits the Float waitlist form. Float planner entries
            are not uploaded as part of that submission.
          </li>
          <li>
            The Support page opens a pre-filled email in your own mail app. SkyCo receives the
            message only after you choose to send it.
          </li>
        </ul>

        <h2 id="limitations">Limitations I will not hide</h2>
        <ul>
          <li>
            SkyCo is a one-person studio. There is no 24/7 on-call rota and no external security
            certification such as SOC 2 or ISO 27001.
          </li>
          <li>
            Calendar observance can differ from calculated readings, especially for lunar calendars
            where a local sighting or ruling sets the date.
          </li>
          <li>
            Float guest records remain in this browser only. They are not cloud-synced or
            application-level encrypted.
          </li>
          <li>
            The repository does not define an automatic retention period for Float waitlist rows.
            Production hosting and database backup retention have not been independently verified
            here.
          </li>
        </ul>

        <h2 id="reporting-a-vulnerability">Reporting a vulnerability</h2>
        <p>
          If you find a security problem, email{" "}
          <a href="mailto:support@skyco.online">support@skyco.online</a> with steps to reproduce it.
          Please do not test against other people's data or run disruptive scans. I aim to
          acknowledge reports within 72 hours.
        </p>

        <h2 id="related">Related</h2>
        <p>
          See the <a href="/privacy">Privacy Policy</a> for collection and retention details and the{" "}
          <a href="/status">Status page</a> for published tool routes. Published means a route
          exists; it is not continuous uptime monitoring.
        </p>
      </Prose>
    </PageShell>
  );
}
