const DAY = 86_400_000;

/**
 * The one date format in the app. Within a week it is relative ("3 days ago"),
 * older than that it is a full date with the year ("Nov 3, 2026").
 * Accepts a timestamp or an ISO date string such as a technique's `added`.
 */
export function formatWhen(when: number | string, now = Date.now()) {
  const at = typeof when === 'number' ? when : new Date(`${when}T00:00:00`).getTime();
  const m = Math.floor((now - at) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return h === 1 ? '1 hour ago' : `${h} hours ago`;
  const d = Math.floor((now - at) / DAY);
  if (d < 7) return d === 1 ? 'yesterday' : `${d} days ago`;
  return new Date(at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export const plural = (n: number, word: string) => `${n} ${n === 1 ? word : `${word}s`}`;
