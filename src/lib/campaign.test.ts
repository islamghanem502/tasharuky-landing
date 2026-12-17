import { describe, expect, it } from 'vitest'
import type { Campaign } from '@/types/content'
import { giftFor, isOpen, left, pct } from '@/lib/campaign'

const base: Campaign = { id: 1, title: 'x', category: 'food', status: 'open', icon: 'food', image: '/x.webp', raised: 250, target: 1000 }

describe('campaign figures', () => {
  it('computes the percentage, capped at 100', () => {
    expect(pct(base)).toBe(25)
    expect(pct({ ...base, raised: 1500 })).toBe(100)
  })

  it('computes what is left, never below zero', () => {
    expect(left(base)).toBe(750)
    expect(left({ ...base, raised: 1500 })).toBe(0)
  })
})

describe('isOpen', () => {
  it('is open while the status is open and the last day is ahead', () => {
    expect(isOpen(base)).toBe(true)
    expect(isOpen({ ...base, ends: '2999-01-01' })).toBe(true)
  })

  it('is closed when ended, completed, or past its last day', () => {
    expect(isOpen({ ...base, status: 'ended' })).toBe(false)
    expect(isOpen({ ...base, status: 'completed' })).toBe(false)
    expect(isOpen({ ...base, ends: '2000-01-01' })).toBe(false)
  })
})

describe('giftFor', () => {
  const gifts = [{ amount: 25, text: 'a blanket' }]
  it('finds the gift of an exact amount', () => {
    expect(giftFor(gifts, 25)).toBe('a blanket')
  })

  it('finds nothing for other amounts or no amount', () => {
    expect(giftFor(gifts, 30)).toBeUndefined()
    expect(giftFor(gifts, null)).toBeUndefined()
    expect(giftFor(undefined, 25)).toBeUndefined()
  })
})
