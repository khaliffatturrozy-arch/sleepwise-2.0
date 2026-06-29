/**
 * Format a date string relative to the given locale.
 */
export function formatDate(date: Date | string, locale = 'en'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Format a time string relative to the given locale.
 */
export function formatTime(date: Date | string, locale = 'en'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Format a duration given in minutes to a human-readable string.
 */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/**
 * Format a decimal value as a percentage string.
 */
export function formatPercentage(value: number): string {
  return `${Math.round(value * 100)}%`;
}

/**
 * Format a score value with an optional maximum.
 */
export function formatScore(value: number, max = 100): string {
  return `${Math.round(value)}/${max}`;
}

/**
 * Format a metric with its unit suffix.
 */
export function formatMetric(value: number, unit: string): string {
  return `${value}${unit}`;
}

/**
 * Format a trend direction and strength into a human-friendly label.
 */
export function formatTrend(
  direction: 'up' | 'down' | 'stable',
  strength: 'strong' | 'moderate' | 'slight'
): string {
  if (direction === 'stable') return 'stable';
  const dir = direction === 'up' ? 'improving' : 'declining';
  return `${strength}ly ${dir}`;
}
