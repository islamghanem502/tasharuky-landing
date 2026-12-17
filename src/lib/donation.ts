import type { DonationFrequency } from '@/types/api'

// Donation rules, shared by the campaign page and the checkout
export const MIN_DONATION = 15 // USD
export const MAX_DONATION = 50000 // USD
export const PRESET_AMOUNTS = [25, 50, 100, 300, 500]
export const FREQUENCIES: DonationFrequency[] = ['one_time', 'monthly']

// A valid amount in dollars, or null. Accepts Arabic-Indic digits.
export function parseAmount(value: string | null | undefined): number | null {
  if (!value) return null
  const latin = value.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace('٫', '.')
  const n = Number(latin)
  return Number.isFinite(n) && n >= MIN_DONATION && n <= MAX_DONATION ? Math.round(n * 100) / 100 : null
}

export const parseFrequency = (value: string | null): DonationFrequency => FREQUENCIES.find((f) => f === value) ?? 'one_time'
