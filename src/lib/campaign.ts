import type { Campaign, CampaignDetails } from '@/types/content'

type Sums = Pick<Campaign, 'raised' | 'target'>

// Percent raised, 0 to 100. Rounded down: 100 means complete.
export const pct = ({ raised, target }: Sums) => Math.min(100, Math.floor((raised / target) * 100))

// Fingerprint ridges completed so far
export const ridgesLit = (c: Sums, ridges: number) => Math.min(ridges, Math.floor((c.raised / c.target) * ridges))

// Amount still needed
export const left = (c: Sums) => Math.max(0, c.target - c.raised)

// Days until the end date, 0 once it has passed
export function daysLeft(ends?: string) {
  if (!ends) return 0
  return Math.max(0, Math.ceil((new Date(ends).getTime() - Date.now()) / 864e5))
}

// Open, and not past its end date
export const isOpen = (c: Campaign) => c.status === 'open' && (!c.ends || daysLeft(c.ends) > 0)

// Text of the gift tier with this amount
export const giftFor = (gifts: CampaignDetails['gifts'], amount: number | null) => gifts?.find((g) => g.amount === amount)?.text

// Text ready for search: ignores case, diacritics and Arabic letter forms
export const fold = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/\p{M}|\u0640/gu, '') // marks and tatweel
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()
    .trim()
