import type { Campaign, IconName } from '@/types/content'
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

// Bar color by what the campaign gives
const tones: Partial<Record<IconName, string>> = { water: 'bg-mint', food: 'bg-mustard', support: 'bg-coral' }
export const tone = (c: Campaign) => tones[c.icon] ?? 'bg-green-light'

// Card shadow, shared by the home row and the campaigns page
export const cardShadow = 'shadow-[0_2px_6px_rgb(7_58_47/0.05),0_30px_60px_-32px_rgb(7_58_47/0.55)]'
