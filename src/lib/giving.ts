const MIN = 1 // USD
const MAX = 50000

// Amount in dollars, or null when it is not valid. Accepts Arabic digits and separators of thousands.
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

// Address of the thanks page. The payment page of the backend returns to the same one.
export const thanksPath = (amount: number, reference: string) => `/thanks?${new URLSearchParams({ amount: String(amount), reference })}`

// A reference from the address, or null when it does not look like one
export const parseReference = (value: string | null) => (value && /^[\w-]{1,40}$/.test(value) ? value : null)
