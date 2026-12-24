import type { Campaign } from '@/types/content'

type Sums = Pick<Campaign, 'raised' | 'target'>

// Share of the goal raised, 0 to 100. Rounded down, so only a full campaign reads 100
export const pct = ({ raised, target }: Sums) => Math.min(100, Math.floor((raised / target) * 100))

// Amount still needed
export const left = ({ raised, target }: Sums) => Math.max(0, target - raised)

// How many of a print's ridges the raised share has completed
export const ridgesLit = (c: Sums, ridges: number) => Math.min(ridges, Math.floor((c.raised / c.target) * ridges))

// $1,250, kept left to right inside Arabic text
export const money = (n: number) => `\u2066$${Math.round(n).toLocaleString('en-US')}\u2069`
