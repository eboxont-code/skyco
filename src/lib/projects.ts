/**
 * Single source of truth for the three currently shipped SkyCo tools.
 * Navigation, the home screen, status, structured data and llms.txt read here.
 */
export type ProjectIcon = "calendar" | "wallet" | "grocery" | "notes" | "default";

export type SkyCoProject = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: ProjectIcon;
  path?: "/chronos" | "/grocery" | "/float";
  why?: string;
  example?: string;
  demo?: string;
  account?: string;
  dataSources?: string[];
  job?: string;
  candidates: string[];
};

export type ResolvedProject = SkyCoProject & {
  href: string;
  live: boolean;
};

export const projectRegistry: SkyCoProject[] = [
  {
    slug: "chronos",
    job: "Read one date in seven calendar systems.",
    name: "Chronos",
    tagline: "Seven calendar systems, side by side",
    description:
      "Gregorian, Nepali Bikram Sambat, Hijri, Hebrew, Chinese, Persian and Indian Saka calendar readings in one view.",
    icon: "calendar",
    path: "/chronos",
    demo: "Choose one date and read it across seven calendar systems.",
    why: "When family, work and observances use different calendars, matching dates should not mean manual conversion.",
    example:
      "Choose one day and compare Gregorian, Nepali Bikram Sambat, Hijri, Hebrew, Chinese, Persian and Indian Saka.",
    account: "No account needed.",
    dataSources: [],
    candidates: [],
  },
  {
    slug: "grocery-packs",
    job: "Start with a practical shopping list grouped by store section.",
    name: "SkyCo Grocery Packs",
    tagline: "Ready-to-use shopping lists",
    description:
      "Choose a sample grocery pack, size it for your household and work through a list grouped by store section.",
    icon: "grocery",
    path: "/grocery",
    demo: "Open a pack and the list is already sorted by store section.",
    why: "A useful shopping list should get you out the door, not give you another app to maintain.",
    example: "Choose a sample pack, adjust the household size and tick items off as you shop.",
    account: "No account needed.",
    dataSources: [],
    candidates: [],
  },
  {
    slug: "float",
    job: "See what is left after pay, bills and instalments.",
    name: "Float",
    tagline: "Know what you can spend this week",
    description:
      "Add pay, bills and buy-now-pay-later instalments to see what is left across a week, fortnight or month in Australian dollars.",
    icon: "wallet",
    path: "/float",
    demo: "Add a pay cycle, bills and instalments to see one clear spendable figure.",
    why: "Pay and bills land on different days, so a bank balance does not always show what is safe to spend.",
    example:
      "Add fortnightly pay, weekly rent and an instalment to see what is left for the current week.",
    account: "No account needed. Guest mode keeps your numbers in this browser only.",
    dataSources: [],
    candidates: [],
  },
  {
    slug: "budget",
    name: "Budget & Expenses",
    tagline: "A straightforward money tracker",
    description:
      "Enter what you spent, see where it goes, and get on with your day. No spreadsheets to maintain.",
    icon: "wallet",
    candidates: [],
  },
  {
    slug: "notes",
    name: "Daily Notes",
    tagline: "One quiet place for a thought",
    description: "Somewhere to drop a note without it turning into another app to manage.",
    icon: "notes",
    candidates: [],
  },
];

const SITE = "https://skyco.online";

export const fallbackDirectory: ResolvedProject[] = projectRegistry.map((project) => ({
  ...project,
  href: project.path ? `${SITE}${project.path}` : (project.candidates[0] ?? `${SITE}/`),
  live: Boolean(project.path),
}));

export function splitDirectory(directory: ResolvedProject[]) {
  return {
    live: directory.filter((project) => project.live),
    upcoming: directory.filter((project) => !project.live),
  };
}

export const liveProjects: ResolvedProject[] = splitDirectory(fallbackDirectory).live;

export function hrefForSlug(slug: string): string {
  return fallbackDirectory.find((project) => project.slug === slug)?.href ?? `${SITE}/`;
}

export function entryHref(project: ResolvedProject): string {
  return project.path ?? project.href;
}
