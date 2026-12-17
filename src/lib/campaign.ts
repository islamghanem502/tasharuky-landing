import type { Campaign, CampaignDetails } from '@/types/content'
import { money } from '@/lib/format'

// Share of the goal raised, 0-100
export const pct = (c: Campaign) => Math.min(100, Math.round((c.raised / c.target) * 100))

// Amount still needed
export const left = (c: Campaign) => Math.max(0, c.target - c.raised)

// Whole dollars
export const usd = (n: number) => money(Math.round(n))

// Whole days until the last day; 0 once it has passed
export function daysLeft(ends?: string) {
  if (!ends) return 0
  return Math.max(0, Math.ceil((new Date(ends).getTime() - Date.now()) / 864e5))
}

// Card shadow, shared by the home row and the campaigns page
export const cardShadow = 'shadow-[0_2px_6px_rgb(7_58_47/0.05),0_30px_60px_-32px_rgb(7_58_47/0.55)]'

// Fill colour by level: red-orange far from the goal, amber half way, green at the goal
export const levelColor = (v: number) =>
  v <= 50 ? `color-mix(in oklab, #d4572a ${100 - v * 2}%, #d18e1c)` : `color-mix(in oklab, #d18e1c ${200 - v * 2}%, var(--color-green-ink))`

// Takes contributions: marked open and not past its last day
export const isOpen = (c: Campaign) => c.status === 'open' && (!c.ends || daysLeft(c.ends) > 0)

// What exactly this amount does, when it matches one of the campaign's gift tiers
export const giftFor = (gifts: CampaignDetails['gifts'], amount: number | null) => (amount === null ? undefined : gifts?.find((g) => g.amount === amount)?.text)
