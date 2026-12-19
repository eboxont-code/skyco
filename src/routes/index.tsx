import { createFileRoute, Link } from "@tanstack/react-router";
import { AboutStudio } from "@/components/AboutStudio";
import { HomeShowroom } from "@/components/HomeShowroom";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { Navbar } from "@/components/Navbar";
import { QuestionAnswers } from "@/components/QuestionAnswers";
import { ToolsGrid } from "@/components/ToolsGrid";
import { TrustBand } from "@/components/TrustBand";
import { fallbackDirectory, splitDirectory, type ResolvedProject } from "@/lib/projects";
import { getProjectDirectory } from "@/lib/projects.functions";
import { availabilityAnswer, dataStorageAnswer, threeToolIntro } from "@/lib/shell-copy";
import { faqPageScript, shareMeta } from "@/lib/seo";
import { BRAND_POSITIONING, BRAND_SHORT_DESCRIPTION } from "@/lib/brand";

const DESCRIPTION = `${BRAND_SHORT_DESCRIPTION} Its current products cover calendar dates, grocery shopping lists and available-spending plans.`;
const SOCIAL_DESCRIPTION = `${BRAND_POSITIONING} Explore Chronos, Grocery Packs and Float.`;

const HOME_FAQS = [
  {
    q: "What is SkyCo?",
    text: threeToolIntro,
  },
  {
    q: "Are the tools free?",
    text: "Yes. The three available SkyCo tools are free to open and use, with no trial and no card details.",
  },
  {
    q: "Do I need an account?",
    text: "No. Chronos, Grocery Packs and Float can all be opened without a SkyCo account.",
  },
  {
    q: "Where does my data stay?",
    text: dataStorageAnswer,
  },
  {
    q: "Is SkyCo designed for phones?",
    text: "Yes. SkyCo is designed mobile-first, with a compact app-style navigation on phones and an expanded layout for tablets and desktop browsers.",
  },
  {
    q: "How do I know a tool is available?",
    text: availabilityAnswer,
  },
];

export const Route = createFileRoute("/")({
  loader: async (): Promise<ResolvedProject[]> => {
    try {
      return await getProjectDirectory();
    } catch {
      return fallbackDirectory;
    }
  },
  head: ({ loaderData }) => {
    const directory = loaderData ?? fallbackDirectory;
    const liveProjects = splitDirectory(directory).live;
    return {
      meta: [
        { title: "SkyCo | Thoughtful software for everyday life" },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: "SkyCo | Thoughtful software for everyday life" },
        { property: "og:description", content: SOCIAL_DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://skyco.online/" },
        ...shareMeta("home", "SkyCo — thoughtful software for everyday life"),
        { name: "twitter:title", content: "SkyCo | Thoughtful software for everyday life" },
        { name: "twitter:description", content: SOCIAL_DESCRIPTION },
      ],
      links: [{ rel: "canonical", href: "https://skyco.online/" }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "SkyCo tools",
            description: DESCRIPTION,
            itemListElement: liveProjects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: project.name,
              description: project.tagline,
              url: `https://skyco.online${project.path ?? ""}`,
            })),
          }),
        },
        faqPageScript(HOME_FAQS),
      ],
    };
  },
  component: Index,
});

function Index() {
  const directory = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background">
      <Navbar directory={directory} />
      <main
        id="main-content"
        tabIndex={-1}
        className="home-sections app-home-main pt-20 md:pt-16 focus:outline-none"
      >
        <Hero />
        <ToolsGrid directory={directory} />
        <HomeShowroom />
        <Mission directory={directory} />
        <TrustBand />
        <AboutStudio />
        <section
          id="faqs"
          aria-labelledby="common-questions-heading"
          className="px-4 py-14 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-deep">
              Good to know
            </p>
            <h2
              id="common-questions-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Common questions, clear answers.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Practical details about using the tools, your data and what is currently available.
            </p>
            <div className="mt-6 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6">
              <QuestionAnswers
                items={HOME_FAQS.map((item, index) => ({
                  id: "home-question-" + index,
                  question: item.q,
                  answer: item.text,
                }))}
              />
            </div>
            <Link
              to="/faq"
              className="mt-5 inline-flex min-h-11 items-center font-semibold text-sky-deep underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring"
            >
              Browse all answers
            </Link>
          </div>
        </section>
      </main>
      <Footer directory={directory} />
    </div>
  );
}
