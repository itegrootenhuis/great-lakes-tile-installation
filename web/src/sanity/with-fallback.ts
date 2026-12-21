/**
 * Fills every empty string, missing object or empty list in `value` from `fallback`.
 * Object list items are only kept when all of their text fields are filled in.
 * A `null` fallback marks an optional field (such as an image) that is passed through as-is,
 * and an empty fallback list passes through every object item (such as gallery images).
 */
export function withFallback<T>(fallback: T, value: unknown): T {
  if (fallback === null) {
    return (value ?? null) as T
  }
  if (typeof fallback === 'boolean') {
    return (typeof value === 'boolean' ? value : fallback) as T
  }
  if (typeof fallback === 'string') {
    return (typeof value === 'string' && value.trim() ? value.trim() : fallback) as T
  }
  if (Array.isArray(fallback)) {
    if (!Array.isArray(value)) return fallback
    if (fallback.length === 0) {
      return value.flatMap((item) => {
        if (typeof item === 'string') return item.trim() ? [item.trim()] : []
        return item && typeof item === 'object' ? [item] : []
      }) as T
    }
    const sample = fallback[0]
    const items =
      sample === undefined || typeof sample === 'string'
        ? value.filter((item) => typeof item === 'string' && item.trim()).map((item) => item.trim())
        : value.filter(
            (item) =>
              item &&
              typeof item === 'object' &&
              Object.keys(sample).every((key) => typeof item[key] === 'string' && item[key].trim()),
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
