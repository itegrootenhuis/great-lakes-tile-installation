export type Json = Record<string, unknown>

const isPlainObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Turns {a: {b: 1}} into [['a', {}], ['a.b', 1]] so each leaf is only set if it is missing. */
export function missingFieldPatches(doc: Json, prefix = ''): Array<[string, unknown]> {
  return Object.entries(doc).flatMap(([key, value]) => {
    if (!prefix && key.startsWith('_')) return []
    const path = prefix ? `${prefix}.${key}` : key
    if (isPlainObject(value)) {
      const {_type} = value
      return [[path, _type ? {_type} : {}], ...missingFieldPatches(value, path)] as Array<[string, unknown]>
    }
    if (prefix && key === '_type') return []
    return [[path, value]]
  })
}
