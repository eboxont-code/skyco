import { cn } from "@/lib/utils";

export const statusTones = [
  "published",
  "planned",
  "live",
  "stale",
  "warning",
  "error",
  "unavailable",
] as const;

export type StatusTone = (typeof statusTones)[number];

const label: Record<StatusTone, string> = {
  published: "Published",
  planned: "Planned",
  live: "Fresh",
  stale: "Stale",
  warning: "Warning",
  error: "Error",
  unavailable: "Unavailable",
};

/** Screen-reader detail. Visual label stays short; the detail keeps the state honest. */
const detail: Record<StatusTone, string> = {
  published: "Published route. Not a continuous uptime check.",
  planned: "Planned. This product is not available yet.",
  live: "A check just returned current data.",
  stale: "Dated last-good value. Not a fresh reading.",
  warning: "Needs a closer look before you rely on it.",
  error: "The last check failed.",
  unavailable: "No usable value right now.",
};

export function StatusBadge({ tone, className }: { tone: StatusTone; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-full border px-2.5 py-1 text-xs font-bold uppercase tracking-wider",
        `status-${tone}`,
        className,
      )}
    >
      <span className="sr-only">{detail[tone]} </span>
      {label[tone]}
    </span>
  );
}
