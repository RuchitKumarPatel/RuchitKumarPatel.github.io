// Dates in content files are "YYYY-MM" (e.g. "2025-04") or "YYYY" when the month is unknown.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2025-04" -> "Apr 2025", "2025" -> "2025". */
export function formatYearMonth(value: string): string {
  const [year, month] = value.split('-');
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

/**
 * A human-readable period with an en dash:
 * "Apr 2026 – Jun 2026", "Sep 2025" (start only), "Oct 2026 – present" (ongoing),
 * "From Feb 2027" (upcoming), "2021 – 2023" (year only).
 */
export function formatPeriod(
  start: string,
  end?: string,
  { ongoing = false, upcoming = false }: { ongoing?: boolean; upcoming?: boolean } = {},
): string {
  const from = formatYearMonth(start);
  if (upcoming) return `From ${from}`;
  if (ongoing) return `${from} – present`;
  if (!end || end === start) return from;
  return `${from} – ${formatYearMonth(end)}`;
}

/** Sort key that orders "YYYY" before every "YYYY-MM" of the same year. */
export const dateKey = (value: string) => (value.length === 4 ? `${value}-00` : value);

/** Newest first by start, then by end (a missing end counts as still running). */
export function compareByStartDesc(
  a: { start: string; end?: string },
  b: { start: string; end?: string },
): number {
  const byStart = dateKey(b.start).localeCompare(dateKey(a.start));
  if (byStart !== 0) return byStart;
  return dateKey(b.end ?? '9999').localeCompare(dateKey(a.end ?? '9999'));
}
