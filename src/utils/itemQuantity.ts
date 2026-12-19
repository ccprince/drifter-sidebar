/** Matches a trailing quantity suffix such as " x3", " X 12" or " ×2". */
const QUANTITY_SUFFIX = /\s+[x×]\s*(\d+)$/i

/**
 * Split a trailing quantity suffix off an item name ("Apple x3" → { name: 'Apple', qty: 3 }).
 * Returns qty null when the name has no suffix.
 */
export function parseQuantity(raw: string): { name: string; qty: number | null } {
  const match = raw.match(QUANTITY_SUFFIX)
  if (!match) return { name: raw, qty: null }
  return { name: raw.slice(0, match.index).trimEnd(), qty: Number(match[1]) }
}
