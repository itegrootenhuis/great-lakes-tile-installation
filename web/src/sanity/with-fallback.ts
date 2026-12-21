/**
 * Fills every empty string, missing object or empty list in `value` from `fallback`.
 * List items are only kept when all of their text fields are filled in.
 */
export function withFallback<T>(fallback: T, value: unknown): T {
  if (typeof fallback === 'string') {
    return (typeof value === 'string' && value.trim() ? value.trim() : fallback) as T
  }
  if (Array.isArray(fallback)) {
    if (!Array.isArray(value)) return fallback
    const required = Object.keys(fallback[0] ?? {})
    const items = value.filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        required.every((key) => typeof item[key] === 'string' && item[key].trim()),
    )
    return (items.length ? items : fallback) as T
  }
  if (fallback && typeof fallback === 'object') {
    const source = value && typeof value === 'object' ? (value as Record<string, unknown>) : {}
    return Object.fromEntries(
      Object.entries(fallback).map(([key, fb]) => [key, withFallback(fb, source[key])]),
    ) as T
  }
  return fallback
}
