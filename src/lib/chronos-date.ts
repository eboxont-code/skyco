/**
 * Format a calendar date for an HTML date input in the viewer's local time zone.
 * Date-only calendar readings should not roll back to the previous day at UTC boundaries.
 */
export function chronosDateInputValue(
  date: Date = new Date(),
  timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone,
): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    calendar: "gregory",
    numberingSystem: "latn",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = (type: "year" | "month" | "day") =>
    parts.find((part) => part.type === type)?.value;

  const year = value("year");
  const month = value("month");
  const day = value("day");
  if (!year || !month || !day) {
    throw new RangeError("Could not format a local calendar date.");
  }

  return `${year.padStart(4, "0")}-${month}-${day}`;
}
