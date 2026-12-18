export type CurrencyPair = {
  slug: string;
  from: string;
  to: string;
  explanation: string;
  related?: string[];
  amounts?: number[];
  source?: "nrb" | "frankfurter" | "coingecko";
  title?: string;
  description?: string;
};

export const PAIRS: CurrencyPair[] = [
  {
    slug: "chf-to-npr",
    from: "CHF",
    to: "NPR",
    source: "nrb",
    title: "CHF to NPR: Swiss Franc to Nepali Rupee | CurrenSee",
    description:
      "Convert Swiss francs to Nepali rupees using Nepal Rastra Bank reference rates, adjusted for the published unit. Common amounts and related pairs.",
    related: ["eur-to-npr", "gbp-to-npr", "usd-to-npr"],
    explanation:
      "This reference uses the midpoint of Nepal Rastra Bank's published buying and selling rates for the Swiss franc, adjusted for its unit. Banks and remittance services may offer a different rate and charge fees.",
  },
  {
    slug: "cny-to-npr",
    from: "CNY",
    to: "NPR",
    source: "nrb",
    title: "CNY to NPR: Chinese Yuan to Nepali Rupee | CurrenSee",
    description:
      "Convert Chinese yuan to Nepali rupees with Nepal Rastra Bank's unit-adjusted reference rate. Check common amounts and related currency pairs.",
    related: ["hkd-to-npr", "jpy-to-npr", "usd-to-npr"],
    explanation:
      "This reference uses the midpoint of Nepal Rastra Bank's published buying and selling rates for the Chinese yuan, adjusted for its unit. Use it to compare amounts, not as a bank or transfer quote.",
  },
  {
    slug: "npr-to-gbp",
    from: "NPR",
    to: "GBP",
    source: "nrb",
    title: "NPR to GBP: Nepali Rupee to British Pound | CurrenSee",
    description:
      "Convert Nepali rupees to British pounds using the inverse of Nepal Rastra Bank's unit-adjusted reference rate. Common amounts and related pairs.",
    related: ["gbp-to-npr", "npr-to-eur", "npr-to-aud", "npr-to-usd"],
    explanation:
      "This reference takes the inverse of Nepal Rastra Bank's buying and selling midpoint for the British pound, adjusted for the published unit. It helps compare rupee savings with pound amounts. Your provider's rate and fees may differ.",
  },
  {
    slug: "npr-to-eur",
    from: "NPR",
    to: "EUR",
    source: "nrb",
    title: "NPR to EUR: Nepali Rupee to Euro | CurrenSee",
    description:
      "Convert Nepali rupees to euros using the inverse of Nepal Rastra Bank's unit-adjusted reference rate. Check common amounts and related pairs.",
    related: ["eur-to-npr", "npr-to-gbp", "npr-to-aud", "npr-to-usd"],
    explanation:
      "This reference takes the inverse of Nepal Rastra Bank's buying and selling midpoint for the euro, adjusted for the published unit. It is a comparison reference, not the rate a bank or remittance service promises.",
  },
  {
    slug: "btc-to-aud",
    from: "BTC",
    to: "AUD",
    source: "coingecko",
    amounts: [0.001, 0.01, 0.1, 0.5, 1],
    related: ["eth-to-aud", "btc-to-usd", "aud-to-usd"],
    title: "BTC to AUD: Bitcoin Price in Australian Dollars",
    description:
      "Bitcoin price in Australian dollars from CoinGecko, with a quick BTC to AUD converter and common amounts. Not financial advice.",
    explanation:
      "Bitcoin trades all day, every day, so its price in Australian dollars moves by the minute. This page shows a recent market price so you can get a quick sense of value. An exchange will show its own buy and sell prices and fees. This is general information, not financial advice.",
  },
  {
    slug: "eth-to-aud",
    from: "ETH",
    to: "AUD",
    source: "coingecko",
    amounts: [0.1, 0.5, 1, 5, 10],
    related: ["btc-to-aud", "aud-to-usd"],
    title: "ETH to AUD: Ethereum Price in Australian Dollars",
    description:
      "Ethereum price in AUD from CoinGecko, with a quick ETH to AUD converter and common amounts. Free, no sign up, not advice.",
    explanation:
      "Ether is the coin used on the Ethereum network. Its price in Australian dollars changes constantly. Use this page for a quick check, then look at the exact price and fees on the platform you use. This is general information, not financial advice.",
  },
  {
    slug: "aud-to-cad",
    from: "AUD",
    to: "CAD",
    source: "frankfurter",
    amounts: [50, 100, 500, 1000, 5000],
    related: ["cad-to-npr", "aud-to-usd", "aud-to-sgd", "aud-to-npr"],
    title: "AUD to CAD: Australian to Canadian Dollar Rate",
    description:
      "Today's AUD to CAD reference rate, a free converter, common amounts and a 30 day chart. Simple, fast and no sign up needed.",
    explanation:
      "This is the reference rate between the Australian and Canadian dollar. Students and workers moving between the two countries often check it before paying rent, fees or a deposit. Use it as a guide, then compare the amount your bank or transfer service will actually send.",
  },
  {
    slug: "aud-to-sgd",
    from: "AUD",
    to: "SGD",
    source: "frankfurter",
    amounts: [50, 100, 500, 1000, 5000],
    related: ["sgd-to-npr", "aud-to-usd", "aud-to-cad", "aud-to-npr"],
    title: "AUD to SGD: Australian to Singapore Dollar Rate",
    description:
      "Today's AUD to SGD reference rate with a free converter, common amounts and a 30 day chart. Quick to use on your phone. No sign up.",
    explanation:
      "This shows how many Singapore dollars one Australian dollar buys at today's reference rate. It is handy for planning a trip, paying course fees or moving savings between the two countries. Card and bank rates include a margin, so check the final amount before you pay.",
  },
  {
    slug: "omr-to-npr",
    from: "OMR",
    to: "NPR",
    source: "nrb",
    amounts: [50, 100, 250, 500, 1000],
    related: ["kwd-to-npr", "bhd-to-npr", "qar-to-npr", "usd-to-npr"],
    title: "OMR to NPR: Omani Rial to Nepali Rupee Today",
    description:
      "Today's Omani rial to Nepali rupee rate from Nepal Rastra Bank. Convert OMR to NPR for common salary amounts. Free, no sign up needed.",
    explanation:
      "This is the rate Nepal Rastra Bank publishes each day for the Omani rial. If you work in Oman and send part of your pay home, it gives you a starting point to check a quote against. A remittance service sets its own rate and fees, so the amount your family receives may be lower.",
  },
  {
    slug: "cad-to-npr",
    from: "CAD",
    to: "NPR",
    explanation:
      "This reference shows the Nepalese rupee value of one CAD. It uses the daily Nepal Rastra Bank buy and sell midpoint, adjusted for the published unit. It is not a transfer quote.",
    related: ["usd-to-npr", "aud-to-npr"],
  },
  {
    slug: "sgd-to-npr",
    from: "SGD",
    to: "NPR",
    explanation:
      "This reference shows the Nepalese rupee value of one SGD. It uses the daily Nepal Rastra Bank buy and sell midpoint, adjusted for the published unit. It is not a transfer quote.",
    related: ["myr-to-npr", "hkd-to-npr"],
  },
  {
    slug: "kwd-to-npr",
    from: "KWD",
    to: "NPR",
    explanation:
      "This reference shows the Nepalese rupee value of one KWD. It uses the daily Nepal Rastra Bank buy and sell midpoint, adjusted for the published unit. It is not a transfer quote.",
    related: ["qar-to-npr", "aed-to-npr", "sar-to-npr", "bhd-to-npr"],
    amounts: [50, 100, 250, 500, 1000],
  },
  {
    slug: "bhd-to-npr",
    from: "BHD",
    to: "NPR",
    explanation:
      "This reference shows the Nepalese rupee value of one BHD. It uses the daily Nepal Rastra Bank buy and sell midpoint, adjusted for the published unit. It is not a transfer quote.",
    related: ["kwd-to-npr", "qar-to-npr"],
  },
  {
    slug: "hkd-to-npr",
    from: "HKD",
    to: "NPR",
    explanation:
      "This reference shows the Nepalese rupee value of one HKD. It uses the daily Nepal Rastra Bank buy and sell midpoint, adjusted for the published unit. It is not a transfer quote.",
    related: ["sgd-to-npr", "usd-to-npr"],
  },
  {
    slug: "aud-to-npr",
    from: "AUD",
    to: "NPR",
    explanation:
      "This rate tells you how many Nepalese rupees one Australian dollar buys today. It matters most when you send money to family in Nepal or plan a trip home. The rupee is pegged to the Indian rupee, so this rate mostly moves with the Australian dollar against the Indian rupee.",
  },
  {
    slug: "npr-to-aud",
    from: "NPR",
    to: "AUD",
    explanation:
      "This rate shows what Nepalese rupees are worth in Australian dollars. It helps when you bring savings from Nepal to Australia or compare prices between the two countries. It moves mostly with the Australian dollar against the Indian rupee.",
  },
  {
    slug: "usd-to-npr",
    from: "USD",
    to: "NPR",
    explanation:
      "This rate tells you how many Nepalese rupees one US dollar buys. Many remittances and overseas salaries are paid in US dollars, so it is one of the most watched rates in Nepal. Because of the peg, it follows the US dollar against the Indian rupee.",
  },
  {
    slug: "npr-to-usd",
    from: "NPR",
    to: "USD",
    explanation:
      "This rate shows the value of Nepalese rupees in US dollars. It is useful for pricing imports, paying overseas fees or checking savings held in rupees. It follows the Indian rupee against the US dollar.",
  },
  {
    slug: "npr-to-inr",
    from: "NPR",
    to: "INR",
    explanation:
      "This rate converts Nepalese rupees into Indian rupees. The two currencies are pegged, so the official rate barely changes. Shops near the border and money changers may still offer a slightly different rate.",
  },
  {
    slug: "inr-to-npr",
    from: "INR",
    to: "NPR",
    explanation:
      "This rate converts Indian rupees into Nepalese rupees under the official peg. It is useful for travel, trade and family payments across the border. The official rate stays fixed, while changers may add their own margin.",
  },
  {
    slug: "aud-to-inr",
    from: "AUD",
    to: "INR",
    explanation:
      "This rate tells you how many Indian rupees one Australian dollar buys. It matters for students, workers and families sending money from Australia to India. It moves with the Australian dollar on world markets.",
  },
  {
    slug: "inr-to-aud",
    from: "INR",
    to: "AUD",
    explanation:
      "This rate shows what Indian rupees are worth in Australian dollars. It helps when you pay Australian fees from India or move savings across. It moves with both economies and global demand for the Australian dollar.",
  },
  {
    slug: "usd-to-aud",
    from: "USD",
    to: "AUD",
    explanation:
      "This rate shows how many Australian dollars one US dollar buys. It affects online shopping, imported goods and overseas income. It is one of the most traded currency pairs in the world.",
  },
  {
    slug: "aud-to-usd",
    from: "AUD",
    to: "USD",
    explanation:
      "This rate shows what one Australian dollar is worth in US dollars. Travellers, importers and anyone buying from US stores watch it closely. It often moves with commodity prices and interest rate news.",
  },
  {
    slug: "gbp-to-npr",
    from: "GBP",
    to: "NPR",
    explanation:
      "This rate tells you how many Nepalese rupees one British pound buys. It matters for families receiving money from the United Kingdom. Because of the peg, it follows the pound against the Indian rupee.",
  },
  {
    slug: "eur-to-npr",
    from: "EUR",
    to: "NPR",
    explanation:
      "This rate tells you how many Nepalese rupees one euro buys. It matters for workers and students in Europe sending money home. It follows the euro against the Indian rupee.",
  },
  {
    slug: "nzd-to-aud",
    from: "NZD",
    to: "AUD",
    explanation:
      "This rate shows how many Australian dollars one New Zealand dollar buys. It matters for people moving, working or shopping across the Tasman. The two currencies often move together.",
  },
  {
    slug: "aud-to-nzd",
    from: "AUD",
    to: "NZD",
    explanation:
      "This rate shows how many New Zealand dollars one Australian dollar buys. It helps with trips, transfers and pricing across the Tasman. Changes are usually gentle because the two economies are closely linked.",
  },
  {
    slug: "qar-to-npr",
    from: "QAR",
    to: "NPR",
    explanation:
      "This rate tells you how many Nepalese rupees one Qatari riyal buys. Many Nepali workers in Qatar send money home, so this rate matters to a lot of families. The riyal is pegged to the US dollar, so it moves much like the US dollar rate.",
  },
  {
    slug: "aed-to-npr",
    from: "AED",
    to: "NPR",
    explanation:
      "This rate tells you how many Nepalese rupees one UAE dirham buys. It matters for workers in the United Arab Emirates sending money to Nepal. The dirham is pegged to the US dollar, so it tracks the US dollar rate closely.",
  },
  {
    slug: "sar-to-npr",
    from: "SAR",
    to: "NPR",
    explanation:
      "This rate tells you how many Nepalese rupees one Saudi riyal buys. It matters for families with relatives working in Saudi Arabia. The riyal is pegged to the US dollar, so it moves with the US dollar rate.",
  },
  {
    slug: "myr-to-npr",
    from: "MYR",
    to: "NPR",
    explanation:
      "This rate tells you how many Nepalese rupees one Malaysian ringgit buys. Malaysia is a common destination for Nepali workers, so many remittances start in ringgit. The ringgit floats, so this rate can move more than the Gulf pairs.",
  },
  {
    slug: "jpy-to-npr",
    from: "JPY",
    to: "NPR",
    explanation:
      "This rate tells you how many Nepalese rupees one Japanese yen buys. It matters for students and workers in Japan sending money to Nepal. Because one yen is a small unit, it is often easier to look at larger amounts.",
  },
  {
    slug: "krw-to-npr",
    from: "KRW",
    to: "NPR",
    explanation:
      "This rate tells you how many Nepalese rupees one South Korean won buys. Many Nepali workers in Korea send money home, so the rate matters to their families. One won is a very small unit, so larger amounts give a clearer picture.",
  },
];

export const pairBySlug = (slug: string) => PAIRS.find((p) => p.slug === slug);
export const pairPath = (p: CurrencyPair) => `/currensee/${p.slug}`;

const hasNpr = (p: CurrencyPair) => p.from === "NPR" || p.to === "NPR";

export function relatedPairs(p: CurrencyPair): CurrencyPair[] {
  if (p.related)
    return p.related.flatMap((slug) => {
      const pair = pairBySlug(slug);
      return pair ? [pair] : [];
    });
  const reverse = PAIRS.find((x) => x.from === p.to && x.to === p.from);
  const others = PAIRS.filter(
    (x) =>
      x.slug !== p.slug &&
      x.slug !== reverse?.slug &&
      [x.from, x.to].some((c) => c === p.from || c === p.to),
  ).sort((a, b) => Number(hasNpr(b)) - Number(hasNpr(a)));
  return [...(reverse ? [reverse] : []), ...others.slice(0, 4)];
}

export const PAIR_GROUPS: { name: string; pairs: CurrencyPair[] }[] = [
  { name: "Nepal", pairs: PAIRS.filter(hasNpr) },
  {
    name: "Australia",
    pairs: PAIRS.filter((p) => !hasNpr(p) && (p.from === "AUD" || p.to === "AUD")),
  },
  { name: "Other", pairs: PAIRS.filter((p) => !hasNpr(p) && p.from !== "AUD" && p.to !== "AUD") },
].filter((g) => g.pairs.length > 0);
