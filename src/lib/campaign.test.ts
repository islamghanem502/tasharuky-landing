import { expect, it } from 'vitest'
import { daysLeft, fold, giftFor, isOpen, left, pct, ridgesLit } from './campaign'
import { money } from './format'

it('reads the share raised', () => {
  expect(pct({ raised: 0, target: 100 })).toBe(0)
  expect(pct({ raised: 999, target: 1000 })).toBe(99)
  expect(pct({ raised: 1500, target: 1000 })).toBe(100)
})

it('lights the last ridge only when the goal is met', () => {
  expect(ridgesLit({ raised: 0, target: 700 }, 7)).toBe(0)
  expect(ridgesLit({ raised: 699, target: 700 }, 7)).toBe(6)
  expect(ridgesLit({ raised: 700, target: 700 }, 7)).toBe(7)
  expect(ridgesLit({ raised: 900, target: 700 }, 7)).toBe(7)
})

it('writes sums in whole dollars', () => {
  expect(money(12500.4)).toContain('$12,500')
})

it('counts what is left, never below zero', () => {
  expect(left({ raised: 300, target: 1000 })).toBe(700)
  expect(left({ raised: 1200, target: 1000 })).toBe(0)
})

it('closes a campaign that ended or passed its last day', () => {
  const day = (n: number) => new Date(Date.now() + n * 864e5).toISOString()
  const c = { id: 1, title: '', category: 'food', status: 'open', photo: { src: '', alt: '' }, raised: 0, target: 1, donors: 0 } as const
  expect(isOpen(c)).toBe(true)
  expect(isOpen({ ...c, ends: day(3) })).toBe(true)
  expect(isOpen({ ...c, ends: day(-1) })).toBe(false)
  expect(isOpen({ ...c, status: 'ended' })).toBe(false)
  expect(daysLeft(day(2.5))).toBe(3)
})

it('names a gift only for its exact amount', () => {
  const gifts = [{ amount: 50, text: 'basket' }]
  expect(giftFor(gifts, 50)).toBe('basket')
  expect(giftFor(gifts, 60)).toBeUndefined()
  expect(giftFor(undefined, 50)).toBeUndefined()
  expect(giftFor(gifts, null)).toBeUndefined()
})

it('searches past case, marks and hamza', () => {
  expect(fold(' الأُسَر ')).toBe(fold('الاسر'))
  expect(fold('الإغاثة')).toBe(fold('الاغاثه'))
  expect(fold('Winter')).toBe('winter')
})
