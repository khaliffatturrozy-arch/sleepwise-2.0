/**
 * Return today's date as an ISO date string (YYYY-MM-DD).
 */
export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Return yesterday's date as an ISO date string.
 */
export function yesterday(): string {
  return daysAgo(1);
}

/**
 * Return a date `n` days ago as an ISO date string.
 */
export function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

/**
 * Return an array of ISO date strings for every day in [start, end].
 */
export function getDateRange(start: string, end: string): string[] {
  const dates: string[] = [];
  const current = new Date(start);
  const stop = new Date(end);
  while (current <= stop) {
    dates.push(current.toISOString().slice(0, 10));
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

/**
 * Format a date range as a human-friendly string.
 */
export function formatDateRange(start: string, end: string): string {
  if (start === end) return start;
  return `${start} – ${end}`;
}

/**
 * Check if two dates fall on the same calendar day.
 */
export function isSameDay(d1: Date | string, d2: Date | string): boolean {
  const a = typeof d1 === 'string' ? new Date(d1) : d1;
  const b = typeof d2 === 'string' ? new Date(d2) : d2;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/**
 * Return the number of calendar days between two dates.
 */
export function daysBetween(d1: Date | string, d2: Date | string): number {
  const a = typeof d1 === 'string' ? new Date(d1) : d1;
  const b = typeof d2 === 'string' ? new Date(d2) : d2;
  const ms = Math.abs(b.getTime() - a.getTime());
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

/**
 * Return the start and end ISO dates for the week containing `date`.
 * Weeks start on Monday.
 */
export function getWeekRange(date: string): { start: string; end: string } {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  const sunday = new Date(d.setDate(monday.getDate() + 6));
  return {
    start: monday.toISOString().slice(0, 10),
    end: sunday.toISOString().slice(0, 10),
  };
}

/**
 * Return the start and end ISO dates for the month containing `date`.
 */
export function getMonthRange(date: string): { start: string; end: string } {
  const d = new Date(date);
  const start = new Date(d.getFullYear(), d.getMonth(), 1);
  const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  return {
    start: start.toISOString().slice(0, 10),
    end: end.toISOString().slice(0, 10),
  };
}
