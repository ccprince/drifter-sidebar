/** Normalize an event number while the user is typing (e.g. "e12" → "E12", "12" → "E12"). */
export function formatEventInput(val: string): string {
  if (val.startsWith('e')) {
    val = 'E' + val.slice(1)
  }
  if (/^\d+$/.test(val)) {
    val = 'E' + val.slice(0, 3)
  }
  return val
}

/** Normalize an event number once editing is finished (e.g. "12" → "E012", "E7" → "E007"). */
export function formatEventBlur(val: string): string {
  if (/^\d+$/.test(val)) {
    val = 'E' + val.slice(0, 3)
  }
  const match = val.match(/^E(\d{1,3})$/)
  if (match) {
    val = 'E' + match[1]!.padStart(3, '0')
  }
  return val
}
