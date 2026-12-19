export type ChangelogEntry = {
  date: string;
  title: string;
  tag: "Improvement" | "Fix" | "New";
  items: string[];
};

export const changelog: ChangelogEntry[] = [
  {
    date: "2026-12-19",
    title: "SkyCo becomes a mobile-first app hub",
    tag: "Improvement",
    items: [
      "The home screen is now a compact launch dashboard for the three current tools.",
      "Phone navigation uses a persistent bottom tab bar with safe-area spacing and larger touch targets.",
      "Tablet and desktop layouts expand the same cards and content without turning the mobile layout into a scaled-down desktop page.",
      "Search metadata, visible FAQs, structured data, privacy and the sitemap now describe the same current product set.",
      "The app manifest shortcuts point only to published tools.",
    ],
  },
];

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
