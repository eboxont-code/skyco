import { QuestionAnswers } from "@/components/QuestionAnswers";
import { shareMeta, breadcrumbScript, faqPageScript } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { useState } from "react";
import { availabilityAnswer, dataStorageAnswer, fiveToolIntro } from "@/lib/shell-copy";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions | SkyCo" },
      {
        name: "description",
        content:
          "Answers about SkyCo accounts, pricing, data storage, accuracy of rates and calendar dates, and how the products relate to each other.",
      },
      { property: "og:title", content: "Frequently Asked Questions | SkyCo" },
      {
        property: "og:description",
        content: "Answers about SkyCo accounts, pricing, data storage and accuracy.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://skyco.online/faq" },
      ...shareMeta("faq", "SkyCo FAQ page share card"),
      { name: "twitter:title", content: "Frequently Asked Questions | SkyCo" },
      {
        name: "twitter:description",
        content: "Answers about SkyCo accounts, pricing, data storage and accuracy.",
      },
    ],
    links: [{ rel: "canonical", href: "https://skyco.online/faq" }],
    scripts: [breadcrumbScript([{ name: "FAQ", path: "/faq" }]), faqPageScript(faqs)],
  }),
  component: FaqPage,
});

const faqs: { q: string; text: string; a: React.ReactNode }[] = [
  {
    q: "What is SkyCo?",
    text: fiveToolIntro,
    a: <>{fiveToolIntro} Each product does one job and runs in the browser.</>,
  },
  {
    q: "Do the products cost anything?",
    text: "No. Everything currently listed on SkyCo is free to open and use, with no trial and no card details.",
    a: (
      <>
        No. Everything currently listed on SkyCo is free to open and use, with no trial and no card
        details.
      </>
    ),
  },
  {
    q: "Do I need an account?",
    text: "No. The five tools currently running on SkyCo can be used without an account.",
    a: (
      <>
        No. The five tools currently running on SkyCo can be used without an account. My Finance
        Friend currently provides a parser preview and does not save a portfolio. Details are in{" "}
        <Link to="/security">Security and data handling</Link>.{" "}
        <Link to="/finance-friend">Use My Finance Friend</Link>.
      </>
    ),
  },
  {
    q: "Where is my data stored?",
    text: dataStorageAnswer,
    a: (
      <>
        {dataStorageAnswer} Support messages go through your own email provider. See{" "}
        <Link to="/privacy">Privacy</Link>.
      </>
    ),
  },
  {
    q: "Does SkyCo connect to my bank or broker?",
    text: "No. SkyCo asks for no banking credentials or card numbers and cannot move money.",
    a: (
      <>
        No, and it never will without being an explicit, separately announced feature. SkyCo asks
        for no banking credentials, no card numbers, and cannot move money.
      </>
    ),
  },
  {
    q: "How accurate are the exchange rates and prices?",
    text: "Rates come from third-party market data providers and can be delayed. They are reference prices, not dealable quotes.",
    a: (
      <>
        They come from third-party market data providers and can be delayed. They are indicative
        reference prices, not dealable quotes, and should not be the only source for a transaction.{" "}
        <Link to="/currensee">Use CurrenSee</Link>.
      </>
    ),
  },
  {
    q: "How accurate are the calendar conversions?",
    text: "Conversions follow published calculation rules. Real-world observance can differ, particularly for lunar calendars.",
    a: (
      <>
        Conversions follow published calculation rules for each calendar system. Real-world
        observance can differ, particularly for lunar calendars where a local sighting or ruling
        sets the date. Treat the result as a reference, not a religious ruling.{" "}
        <Link to="/chronos">Use Chronos</Link>.
      </>
    ),
  },
  {
    q: "Where do the products run?",
    text: "Every published product runs directly on skyco.online at its own path.",
    a: (
      <>
        Every published product runs directly on skyco.online at its own path, such as /currensee or
        /finance-friend. The product directory and navigation always keep you on the SkyCo hub.
      </>
    ),
  },
  {
    q: "Is there an app to install?",
    text: "No. Everything runs in a phone or desktop browser.",
    a: (
      <>
        No. Everything runs in the browser on phone or desktop. You can add any product to your home
        screen from your browser menu if you want an icon.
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
    text: "Yes. Email support@skyco.online. Ideas that solve a repeated chore have the best chance of being built.",
    a: (
      <>
        Yes. Email{" "}
        <a
          href="mailto:support@skyco.online"
          className="font-semibold text-sky-deep underline underline-offset-2"
        >
          support@skyco.online
        </a>{" "}
        or use the <Link to="/support">Support page</Link>. Ideas that solve a repeated chore have
        the best chance of being built.
      </>
    ),
  },
  {
    q: "How do I know a product is available?",
    text: availabilityAnswer,
    a: (
      <>
        {availabilityAnswer} Details are on the <Link to="/status">Status page</Link>.
      </>
    ),
  },
  {
    q: "Can I choose light or dark?",
    text: "Yes. The header control offers System, Light and Dark. The choice is stored in this browser under the key skyco.theme and is not sent to SkyCo. System follows your device.",
    a: (
      <>
        Yes. The header control offers System, Light and Dark. The choice is stored in this browser
        under the key skyco.theme and is not sent to SkyCo. System follows your device. Details are
        on the <Link to="/privacy">Privacy page</Link>.
      </>
    ),
  },
];

function FaqPage() {
  const [query, setQuery] = useState("");
  const matches = (faq: (typeof faqs)[number]) =>
    `${faq.q} ${faq.text}`.toLowerCase().includes(query.trim().toLowerCase());
  const matchCount = faqs.filter(matches).length;
  return (
    <PageShell
      eyebrow="Answers"
      title="Frequently asked questions"
      intro="The questions I get most, answered plainly. If yours is not here, email support@skyco.online."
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
        className="mt-2 min-h-11 w-full rounded-lg border border-border bg-background px-3 text-foreground focus-visible:ring-2 focus-visible:ring-ring"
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
      <nav aria-label="On this page" className="mb-8">
        <p className="font-semibold text-foreground">On this page</p>
        <ul className="flex flex-wrap gap-5">
          {["General", "Privacy and data", "Products"].map((name) => (
            <li key={name}>
              <a
                href={`#${name.toLowerCase().replaceAll(" ", "-")}`}
                className="inline-flex min-h-11 items-center text-sky-deep underline focus-visible:ring-2 focus-visible:ring-ring"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {[
        { name: "General", indices: [0, 1, 9, 10, 11] },
        { name: "Privacy and data", indices: [2, 3, 4, 12] },
        { name: "Products", indices: [5, 6, 7, 8] },
      ].map((group) => (
        <section key={group.name} className="mb-8">
          <h2
            id={group.name.toLowerCase().replaceAll(" ", "-")}
            className="scroll-mt-24 text-xl font-bold text-foreground"
          >
            {group.name}
          </h2>
          <QuestionAnswers
            items={group.indices.flatMap((index) => {
              const faq = faqs[index];
              return faq && matches(faq)
                ? [{ id: `question-${index}`, question: faq.q, answer: faq.a }]
                : [];
            })}
          />
        </section>
      ))}

      <p className="mt-8 text-sm text-muted-foreground">
        Still stuck? Email{" "}
        <a
          href="mailto:support@skyco.online"
          className="font-semibold text-sky-deep underline underline-offset-2"
        >
          support@skyco.online
        </a>{" "}
        or use the{" "}
        <Link to="/support" className="font-semibold text-sky-deep underline underline-offset-2">
          Support page
        </Link>
        .
      </p>
    </PageShell>
  );
}
