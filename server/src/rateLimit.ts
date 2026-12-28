const WINDOW_MS = 10 * 60 * 1000;
/** Generous, as a whole church may share one address. */
const MAX_PER_VISITOR = 20;
const MAX_IN_TOTAL = 200;

/** Slows down anyone creating payment pages in bulk. Resets when the service restarts. */
export function createRateLimit(now = Date.now) {
  const counts = new Map<string, number>();
  let total = 0;
  let windowEnd = 0;

  return (visitor: string): boolean => {
    if (now() >= windowEnd) {
      counts.clear();
      total = 0;
      windowEnd = now() + WINDOW_MS;
    }
    const count = counts.get(visitor) ?? 0;
    if (count >= MAX_PER_VISITOR || total >= MAX_IN_TOTAL) return false;
    counts.set(visitor, count + 1);
    total += 1;
    return true;
  };
}
