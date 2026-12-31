const MIN = 1 // USD
const MAX = 50000

// Amount in dollars, or null when it is not valid. Accepts Arabic digits and thousands: ١٬٠٠٠ or 1,000.
export function parseAmount(value: string | null): number | null {
  if (!value) return null
  const latin = value
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace('٫', '.')
    .replace(/[,٬](?=\d{3}(\D|$))/g, '')
  const n = Number(latin)
  return Number.isFinite(n) && n >= MIN && n <= MAX ? Math.round(n * 100) / 100 : null
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
