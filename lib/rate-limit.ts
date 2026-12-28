// In memory, so the limit is per server instance.
const hits = new Map<string, number[]>();

export function allow(key: string, limit = 5, windowMs = 60_000, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) return false;
  if (hits.size > 10_000) hits.clear();
  hits.set(key, [...recent, now]);
  return true;
}
