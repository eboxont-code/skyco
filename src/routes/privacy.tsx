import { shareMeta, breadcrumbScript, pageScript } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose, Callout } from "@/components/PageShell";
import { BRAND_SHORT_DESCRIPTION } from "@/lib/brand";

const UPDATED = "19 December 2026";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy for SkyCo web tools" },
      {
        name: "description",
        content: "What SkyCo stores, what it does not, and how its three tools handle your data.",
      },
      { property: "og:title", content: "Privacy policy for SkyCo web tools" },
      {
        property: "og:description",
        content: "What SkyCo stores, what it does not, and how its three tools handle your data.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://skyco.online/privacy" },
      ...shareMeta("privacy", "SkyCo Privacy page share card"),
      { name: "twitter:title", content: "Privacy policy for SkyCo web tools" },
      {
        name: "twitter:description",
        content: "What SkyCo stores, what it does not, and how its three tools handle your data.",
      },
    ],
    links: [{ rel: "canonical", href: "https://skyco.online/privacy" }],
    scripts: [
      breadcrumbScript([{ name: "Privacy", path: "/privacy" }]),
      pageScript(
        "WebPage",
        "SkyCo Privacy",
        "/privacy",
        `${BRAND_SHORT_DESCRIPTION} Learn what Chronos, Grocery Packs and Float store and how data is handled.`,
      ),
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Trust"
      title="Privacy Policy"
      intro="SkyCo is a small studio. The short version: I collect as little as possible, and no SkyCo product sells or shares your data with advertisers."
      updated={UPDATED}
    >
      <nav aria-label="On this page" className="mb-8">
        <p className="font-semibold text-foreground">On this page</p>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a
              href="#who-this-covers"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Who this covers
            </a>
          </li>
          <li>
            <a
              href="#what-i-collect"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              What I collect
            </a>
          </li>
          <li>
            <a
              href="#what-i-do-not-do"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              What I do not do
            </a>
          </li>
          <li>
            <a
              href="#third-party-services"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Third-party services
            </a>
          </li>
          <li>
            <a
              href="#cookies"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Cookies
            </a>
          </li>
          <li>
            <a
              href="#retention-and-deletion"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Retention and deletion
            </a>
          </li>
          <li>
            <a
              href="#children"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Children
            </a>
          </li>
          <li>
            <a
              href="#changes"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Changes
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <Prose>
        <Callout title="The short version">
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Most SkyCo products work without an account.</li>
            <li>I do not sell personal data, and there are no advertising trackers.</li>
            <li>
              Financial figures you enter are yours; SkyCo has no access to your bank or broker.
            </li>
            <li>Email me at support@skyco.online to ask what is stored or to have it deleted.</li>
          </ul>
        </Callout>

        <h2 id="who-this-covers" className="scroll-mt-24">
          Who this covers
        </h2>
        <p>
          This policy applies to skyco.online and its three shipped tools: Chronos, SkyCo Grocery
          Packs and Float.
        </p>

        <h2 id="what-i-collect" className="scroll-mt-24">
          What I collect
        </h2>
        <h3>On this website</h3>
        <p>
          The product tools do not require an account. The Support page keeps only the message text
          in this browser tab's session storage while you write; the topic, product and optional
          name stay in page memory. Submitting the form opens a pre-filled email in your own mail
          app. The subject contains the selected topic and product; the body contains the message,
          optional name and browser user-agent string. SkyCo does not receive the message unless you
          press Send in that app. The saved message draft is removed when you submit the form to
          open your email app.
        </p>
        <p>
          The production host may process technical request details such as IP address, browser
          type, requested page and timestamp. The active host and its exact log-retention settings
          are not established in this repository review.
        </p>

        <h3>In Chronos</h3>
        <p>
          The selected date is reflected in the page URL as `?date=YYYY-MM-DD` as you change it, and
          a copied or shared link includes that date. The comparison date and date-of-birth inputs
          remain in page memory only. Calendar conversion runs in your browser; no calendar
          calculation service receives those dates. No account is required. If you request a
          calendar download, an all-day event file is created in your browser; importing it into a
          calendar app is your choice.
        </p>

        <h3>In SkyCo Grocery Packs</h3>
        <p>
          Checked items are stored per pack in this browser's local storage. The selected household
          size is also stored there. The list validates saved checked-item data and supports
          migration from legacy and unversioned saved checks into version 2 per-pack records. These
          settings remain until you reset them or clear site data. If browser storage is blocked,
          the list still works for the current visit. If you choose Copy or Share, the list is
          handed to your clipboard or your device's share sheet.
        </p>

        <h3>In Float</h3>
        <p>
          Float starts with sample figures. Your edits stay in page memory unless you explicitly
          choose Keep my numbers as a guest. Guest mode stores income, bill and BNPL entries in this
          browser's local storage, including names, amounts, dates, recurrence and optional deal
          details. Clear my numbers removes the saved guest record. This browser storage is not
          application-level encrypted and is not cloud synced.
        </p>
        <p>
          Share these numbers first asks for explicit confirmation before creating a URL containing
          the entries as Base64 URL-safe encoded data. Cancel or Escape closes the dialog without
          creating or copying a link. Base64 is not encryption. The link can include names, amounts,
          dates, recurrence, original amounts and deal end dates. Anyone with the link can decode
          and read those details, and can copy or forward the link. The URL may also appear in
          browser history and may be processed in hosting request logs when opened. Do not share
          figures you would not want a link recipient to see.
        </p>

        <h3>Float waitlist</h3>
        <p>
          If you submit the Float waitlist form, the selected product, email address and optional
          name are sent to a server function and inserted into our backend database
          <code>waitlist_submissions</code> table with a generated record ID and submission
          timestamp. This is server-side storage, separate from your Float planner entries. The
          repository does not define an automatic deletion period.
        </p>

        <h2 id="what-i-do-not-do" className="scroll-mt-24">
          What I do not do
        </h2>
        <ul>
          <li>No selling or renting of personal data.</li>
          <li>No advertising networks and no behavioural ad tracking.</li>
          <li>No collecting of bank credentials, card numbers or government identifiers.</li>
        </ul>

        <h2 id="third-party-services" className="scroll-mt-24">
          Third-party services
        </h2>
        <p>Outside services currently used by the remaining experiences:</p>
        <ul>
          <li>
            <strong>Our hosting and development providers</strong> store the product, optional name
            and email address when you submit the Float waitlist form. The app does not send Float
            planner entries to those providers.
          </li>
          <li>
            <strong>Hosting infrastructure</strong> serves the website and may process technical
            request details such as IP address, user agent, requested URL and timestamp. The active
            production host and its exact log-retention settings are not identified in this
            repository, so those details have not been independently verified here.
          </li>
          <li>
            Support email is opened in your own mail app. Your email provider handles the message
            only after you choose to send it.
          </li>
        </ul>

        <h2 id="cookies" className="scroll-mt-24">
          Cookies and browser storage
        </h2>
        <p>
          SkyCo does not use advertising or behavioural tracking cookies. Product preferences and
          saved entries described above use browser local storage, while the Support draft uses
          session storage. Those browser storage mechanisms are separate from cookies. Chronos puts
          the selected date in the page URL. Float share links contain URL-safe Base64 planner data
          only after you confirm sharing; Base64 is not encryption.
        </p>

        <h3>Theme preference</h3>
        <p>
          The header control stores your colour theme in this browser&rsquo;s local storage under
          the key <code>skyco.theme</code>. The stored value is one of <code>system</code>,{" "}
          <code>light</code> or <code>dark</code>. It is not sent to SkyCo. If storage is blocked,
          the page follows the device setting for that visit only and the choice is forgotten when
          you leave.
        </p>

        <h2 id="retention-and-deletion" className="scroll-mt-24">
          Retention and deletion
        </h2>
        <p>
          Grocery settings and Float guest records remain in this browser until you remove them with
          the product controls or clear this site's browser data. Chronos comparison and
          date-of-birth inputs stay in page memory and reset when you leave or reload the page. The
          Support message draft is kept in session storage while you write and is removed when you
          submit the form to open your email app. The repository does not define an automatic
          deletion period for Float waitlist submissions; contact support@skyco.online to request
          deletion.
        </p>

        <h2 id="children" className="scroll-mt-24">
          Children
        </h2>
        <p>
          SkyCo products are not directed at children under 13 and I do not knowingly collect their
          data.
        </p>

        <h2 id="changes" className="scroll-mt-24">
          Changes
        </h2>
        <p>
          If this policy changes in a way that affects you, the updated date at the top of this page
          changes and the change is listed on the <a href="/changelog">What&rsquo;s new</a> page.
        </p>

        <h2 id="contact" className="scroll-mt-24">
          Contact
        </h2>
        <p>
          Privacy questions, access requests and deletion requests all go to{" "}
          <a href="mailto:support@skyco.online">support@skyco.online</a>.
        </p>
      </Prose>
    </PageShell>
  );
}
