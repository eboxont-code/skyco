import { QuestionAnswers } from "@/components/QuestionAnswers";
import { shareMeta, breadcrumbScript, faqPageScript } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { useState } from "react";

const faqs: { q: string; text: string; a: React.ReactNode }[] = [
  {
    q: "What is SkyCo?",
    text: "SkyCo brings together three free browser tools: Chronos for seven calendar systems, Grocery Packs for practical shopping lists, and Float for planning what is left after pay and bills.",
    a: (
      <>
        SkyCo brings together three free browser tools: Chronos for seven calendar systems, Grocery
        Packs for practical shopping lists, and Float for planning what is left after pay and bills.
        Each tool does one job and runs on skyco.online.
      </>
    ),
  },
  {
    q: "Are the tools free?",
    text: "Yes. The three available SkyCo tools are free to open and use, with no trial and no card details.",
    a: (
      <>
        Yes. The three available SkyCo tools are free to open and use, with no trial and no card
        details.
      </>
    ),
  },
  {
    q: "Do I need an account?",
    text: "No. Chronos, Grocery Packs and Float can all be opened without a SkyCo account.",
    a: (
      <>
        No. Chronos, Grocery Packs and Float can all be opened without a SkyCo account. Float only
        stores your entries in this browser after you explicitly choose guest mode. See{" "}
        <Link to="/privacy">Privacy</Link> for details.
      </>
    ),
  },
  {
    q: "Where is my data stored?",
    text: "Chronos performs calendar calculations in your browser. Grocery Packs can keep checklist and household-size preferences in this browser. Float stores figures in this browser only after you choose guest mode.",
    a: (
      <>
        Chronos performs calendar calculations in your browser. Grocery Packs can keep checklist and
        household-size preferences in this browser. Float stores figures in this browser only after
        you choose guest mode. See the <Link to="/privacy">Privacy page</Link> for the exact
        details.
      </>
    ),
  },
  {
    q: "Does SkyCo connect to my bank or broker?",
    text: "No. SkyCo does not connect to a bank, broker or buy-now-pay-later account. Float uses figures you enter yourself.",
    a: (
      <>
        No. SkyCo does not connect to a bank, broker or buy-now-pay-later account. Float uses
        figures you enter yourself and cannot move money.
      </>
    ),
  },
  {
    q: "How accurate are the calendar conversions?",
    text: "Chronos follows published calculation rules. Real-world observance can differ, particularly for lunar calendars.",
    a: (
      <>
        Chronos follows published calculation rules for each calendar system. Real-world observance
        can differ, particularly for lunar calendars where a local sighting or ruling sets the date.
        Treat the result as a reference, not a religious ruling.{" "}
        <Link to="/chronos">Open Chronos</Link>.
      </>
    ),
  },
  {
    q: "Where do the tools run?",
    text: "Every published SkyCo tool runs directly on skyco.online at its own path.",
    a: (
      <>
        Every published SkyCo tool runs directly on skyco.online at its own path. The home screen
        and app navigation keep the tools together in one place.
      </>
    ),
  },
  {
    q: "Is SkyCo designed for phones?",
    text: "Yes. SkyCo uses a mobile-first layout and app-style navigation on phones, then expands for tablets and desktop browsers.",
    a: (
      <>
        The interface is designed for touch screens first, with persistent bottom navigation on
        phones and a wider layout for tablets and desktop browsers. You can also add SkyCo to your
        home screen from your browser menu.
      </>
    ),
  },
  {
    q: "Who builds SkyCo?",
    text: "SkyCo is a founder-led company, currently one person doing the design, build and support.",
    a: (
      <>
        SkyCo is a founder-led company, currently one person doing the design, build and support.
        More on the <Link to="/about">About page</Link>.
      </>
    ),
  },
  {
    q: "Can I request a tool?",
    text: "Yes. Email support@skyco.online or use the Support page to suggest a useful everyday tool.",
    a: (
      <>
        Yes. Email <a href="mailto:support@skyco.online">support@skyco.online</a> or use the{" "}
        <Link to="/support">Support page</Link>. Ideas that solve a repeated everyday task have the
        best chance of being built.
      </>
    ),
  },
  {
    q: "How do I know a tool is available?",
    text: "The Status page lists published and planned tools. Published means a route exists; it is not continuous uptime monitoring.",
    a: (
      <>
        The Status page lists published and planned tools. Published means a route exists; it is not
        continuous uptime monitoring. See the <Link to="/status">Status page</Link>.
      </>
    ),
  },
  {
    q: "Can I choose light or dark?",
    text: "Yes. The header offers System, Light and Dark. Your choice is stored in this browser and is not sent to SkyCo.",
    a: (
      <>
        Yes. The header offers System, Light and Dark. Your choice is stored in this browser under
        the key skyco.theme and is not sent to SkyCo. Details are on the{" "}
        <Link to="/privacy">Privacy page</Link>.
      </>
    ),
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "SkyCo FAQ: tools, privacy and using SkyCo on mobile" },
      {
        name: "description",
        content:
          "Clear answers about SkyCo's free tools, app-like mobile experience, account requirements, privacy, data storage and accuracy.",
      },
      { property: "og:title", content: "SkyCo FAQ: tools, privacy and using SkyCo on mobile" },
      {
        property: "og:description",
        content: "Answers about SkyCo tools, mobile use, privacy and data handling.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://skyco.online/faq" },
      ...shareMeta("faq", "SkyCo frequently asked questions"),
      { name: "twitter:title", content: "SkyCo FAQ: tools, privacy and using SkyCo on mobile" },
      {
        name: "twitter:description",
        content: "Answers about SkyCo tools, mobile use, privacy and data handling.",
      },
    ],
    links: [{ rel: "canonical", href: "https://skyco.online/faq" }],
    scripts: [breadcrumbScript([{ name: "FAQ", path: "/faq" }]), faqPageScript(faqs)],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [query, setQuery] = useState("");
  const matches = (faq: (typeof faqs)[number]) =>
    `${faq.q} ${faq.text}`.toLowerCase().includes(query.trim().toLowerCase());
  const matchCount = faqs.filter(matches).length;
  return (
    <PageShell
      eyebrow="Answers"
      title="Frequently asked questions"
      intro="The questions people ask most about SkyCo, answered plainly. If yours is not here, email support@skyco.online."
    >
      <label htmlFor="faq-search" className="block font-semibold text-foreground">
        Search questions
      </label>
      <input
        id="faq-search"
        type="search"
        value={query}
        maxLength={200}
        onChange={(event) => setQuery(event.target.value)}
        aria-describedby="faq-match-count"
        className="mt-2 min-h-12 w-full rounded-xl border border-border bg-background px-4 text-base text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      />
      <p
        id="faq-match-count"
        role="status"
        aria-live="polite"
        className="mb-6 mt-2 text-sm text-muted-foreground"
      >
        {matchCount} {matchCount === 1 ? "question matches" : "questions match"}
        {query.trim() ? " your search" : ""}.
      </p>
      <QuestionAnswers
        items={faqs.flatMap((faq, index) =>
          matches(faq) ? [{ id: `faq-${index}`, question: faq.q, answer: faq.a }] : [],
        )}
      />
      <p className="mt-8 text-sm text-muted-foreground">
        Need more help?{" "}
        <Link to="/support" className="font-semibold text-sky-deep underline">
          Contact SkyCo support
        </Link>
        .
      </p>
    </PageShell>
  );
}
