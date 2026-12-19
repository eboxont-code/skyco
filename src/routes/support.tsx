import { shareMeta, breadcrumbScript, pageScript } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, Bug, Lightbulb, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/PageShell";
import { SUPPORT_EMAIL } from "@/lib/site-nav";
import { ContactForm } from "@/components/ContactForm";
import { ProductFaqs } from "@/components/ProductFaqs";
import { BRAND_SHORT_DESCRIPTION } from "@/lib/brand";

export const Route = createFileRoute("/support")({
  validateSearch: (search: Record<string, unknown>): { product?: string; topic?: string } => ({
    product: typeof search.product === "string" ? search.product : undefined,
    topic: typeof search.topic === "string" ? search.topic : undefined,
  }),
  head: () => ({
    meta: [
      { title: "SkyCo support: report a problem or ask a question" },
      {
        name: "description",
        content:
          "Get help with a SkyCo product, report a bug, request a feature or ask a privacy question. One inbox, answered by the person who built it.",
      },
      { property: "og:title", content: "SkyCo support: report a problem or ask a question" },
      {
        property: "og:description",
        content: "Get help with a SkyCo product, report a bug or ask a privacy question.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://skyco.online/support" },
      ...shareMeta("support", "SkyCo Support page share card"),
      { name: "twitter:title", content: "SkyCo support: report a problem or ask a question" },
      {
        name: "twitter:description",
        content: "Get help with a SkyCo product, report a bug or ask a privacy question.",
      },
    ],
    links: [{ rel: "canonical", href: "https://skyco.online/support" }],
    scripts: [
      breadcrumbScript([{ name: "Support", path: "/support" }]),
      pageScript(
        "ContactPage",
        "SkyCo Support",
        "/support",
        `${BRAND_SHORT_DESCRIPTION} Contact SkyCo for product help, bug reports, ideas or privacy questions.`,
      ),
    ],
  }),
  component: SupportPage,
});

const routes = [
  {
    icon: Bug,
    title: "Something is broken",
    body: "Tell me the product, what you did, and what you saw. A screenshot and your browser help a lot.",
    subject: "Bug report",
  },
  {
    icon: Lightbulb,
    title: "Feature or product idea",
    body: "If a tool would save you a repeated chore, I want to hear it. Most SkyCo products started that way.",
    subject: "Feature idea",
  },
  {
    icon: ShieldCheck,
    title: "Privacy or security",
    body: "Ask what is stored, request deletion, or report a vulnerability with steps to reproduce.",
    subject: "Privacy or security question",
  },
  {
    icon: Mail,
    title: "Anything else",
    body: "General questions, partnerships, or a note about something that reads wrong on the site.",
    subject: "Hello SkyCo",
  },
];

function SupportPage() {
  return (
    <PageShell
      eyebrow="Support"
      title="Get in touch"
      intro="Write to support@skyco.online. I read it. I aim to reply within two working days, and that is an aim, not a monitored queue."
      wide
    >
      <p className="mb-6">
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="inline-flex min-h-11 items-center text-lg font-bold text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {SUPPORT_EMAIL}
        </a>
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {routes.map(({ icon: Icon, title, body, subject }) => (
          <a
            key={title}
            href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`}
            className="group rounded-2xl border border-sky-bright/20 bg-card p-6 transition-colors hover:border-sky-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-bright to-sky-azure text-white">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-foreground">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            <p className="mt-4 text-sm font-bold text-sky-deep">Email about this</p>
          </a>
        ))}
      </div>

      <ProductFaqs />
      <p className="mt-8 text-sm text-muted-foreground">
        <strong className="text-foreground">Before you write:</strong> the{" "}
        <Link
          to="/faq"
          className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          common questions
        </Link>
        ,{" "}
        <Link
          to="/status"
          className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          product status
        </Link>{" "}
        and{" "}
        <Link
          to="/security"
          className="inline-flex min-h-11 items-center text-sky-deep underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          data handling
        </Link>{" "}
        pages may have the answer.
      </p>
      <ContactForm
        key={`${Route.useSearch().product}-${Route.useSearch().topic}`}
        initialProduct={Route.useSearch().product}
        initialTopic={Route.useSearch().topic}
      />

      <div className="mt-10">
        <Prose>
          <h2>Direct email</h2>
          <p>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> reaches me for everything above.
            There is no ticket system and no chatbot in between.
          </p>

          <h2>Before you write</h2>
          <ul>
            <li>
              A missing rate is not a monitored outage. The <Link to="/status">Status page</Link>{" "}
              lists published routes and can run one manual USD to EUR check. It does not watch
              every product continuously.
            </li>
            <li>
              Common questions about accounts, data and accuracy are answered on the{" "}
              <Link to="/faq">FAQ</Link>.
            </li>
            <li>
              Recent releases and fixes are listed on <Link to="/changelog">What&rsquo;s new</Link>.
            </li>
          </ul>

          <h2>What I cannot help with</h2>
          <p>
            SkyCo cannot advise on investments, taxes or religious date observance. Products are
            reference tools, and the <Link to="/terms">Terms of Use</Link> explain the limits.
          </p>
        </Prose>
      </div>
    </PageShell>
  );
}
