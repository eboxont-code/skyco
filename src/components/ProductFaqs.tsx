import { QuestionAnswers } from "@/components/QuestionAnswers";
import { Link } from "@tanstack/react-router";

const groups = [
  {
    name: "Chronos",
    to: "/chronos",
    faqs: [
      [
        "Which calendars are shown?",
        "Gregorian, Nepali (Bikram Sambat), Hijri (Islamic), Hebrew, Chinese, Persian and Indian Saka, calculated in your browser.",
      ],
      [
        "Does it list festivals or holidays?",
        "Yes. Chronos shows selected monthly observances for some calendars as reference dates, where available. It is not a complete or authoritative holiday calendar; local moon sightings, panchang and regional rulings can differ.",
      ],
      [
        "Is Indian Saka the same as Nepali Bikram Sambat?",
        "No. They are separate calendar systems. Chronos shows Nepali Bikram Sambat and the Indian national Saka calendar as distinct readings.",
      ],
    ],
  },
  {
    name: "Grocery Packs",
    to: "/grocery",
    faqs: [
      [
        "Are these real shop prices?",
        "No. The packs are labelled samples with quantities only. There are no prices, shops or suppliers involved.",
      ],
      [
        "How do I print a list?",
        "Pick a pack and household size, then use Print this list. Only the list is printed.",
      ],
      [
        "Are my ticks saved?",
        "Ticks are saved for each pack in this browser when browser storage is available.",
      ],
    ],
  },
  {
    name: "Float",
    to: "/float",
    faqs: [
      [
        "Do I need an account to use Float?",
        "No. Float works without an account. Guest mode keeps your numbers in this browser only.",
      ],
      [
        "Does Float connect to my bank or Afterpay?",
        "No. Float never asks for bank or BNPL logins. You type in your pay, bills and instalments yourself.",
      ],
      [
        "How is the spend number worked out?",
        "Float adds the pay landing in the chosen window, then takes away the bills and BNPL instalments due in it.",
      ],
    ],
  },
];

export function ProductFaqs() {
  return (
    <section aria-labelledby="product-faq-heading" className="mt-12">
      <h2
        id="product-faq-heading"
        className="text-2xl font-extrabold tracking-tight text-foreground"
      >
        Quick answers by product
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {groups.map((g) => (
          <div
            key={g.name}
            className="rounded-2xl border border-sky-bright/25 bg-card p-5 shadow-lg sm:p-6"
          >
            <h3 id={`faq-${g.to.slice(1)}`} className="text-lg font-bold text-foreground">
              <Link
                to={g.to}
                className="inline-flex min-h-11 items-center rounded-sm text-sky-deep underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {g.name}
              </Link>
            </h3>
            <QuestionAnswers
              collapsible
              items={g.faqs.map(([q, a], index) => ({
                id: `faq-${g.to.slice(1)}-${index + 1}`,
                question: q,
                answer: a,
              }))}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
