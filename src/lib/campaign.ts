import type { Campaign, CampaignDetails } from '@/types/content'

type Sums = Pick<Campaign, 'raised' | 'target'>

// Share of the goal raised, 0 to 100. Rounded down, so only a full campaign reads 100
export const pct = ({ raised, target }: Sums) => Math.min(100, Math.floor((raised / target) * 100))

// How many of a print's ridges the raised share has completed
export const ridgesLit = (c: Sums, ridges: number) => Math.min(ridges, Math.floor((c.raised / c.target) * ridges))

// Amount still needed
export const left = (c: Sums) => Math.max(0, c.target - c.raised)

// Whole days until the last day; 0 once it has passed
export function daysLeft(ends?: string) {
  if (!ends) return 0
  return Math.max(0, Math.ceil((new Date(ends).getTime() - Date.now()) / 864e5))
}

// Takes contributions: marked open and not past its last day
export const isOpen = (c: Campaign) => c.status === 'open' && (!c.ends || daysLeft(c.ends) > 0)

// What exactly this amount does, when it matches one of the campaign's gift tiers
export const giftFor = (gifts: CampaignDetails['gifts'], amount: number | null) => gifts?.find((g) => g.amount === amount)?.text

// Text as the search compares it: case, diacritics, hamza forms, ta marbuta and alif maqsura do not matter
export const fold = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/\p{M}|\u0640/gu, '') // marks and tatweel
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()
    .trim()
