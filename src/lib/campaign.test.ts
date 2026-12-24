import { expect, it } from 'vitest'
import { left, money, pct, ridgesLit } from './campaign'

it('reads the share raised', () => {
  expect(pct({ raised: 0, target: 100 })).toBe(0)
  expect(pct({ raised: 999, target: 1000 })).toBe(99)
  expect(pct({ raised: 1500, target: 1000 })).toBe(100)
})

it('never asks for less than nothing', () => {
  expect(left({ raised: 400, target: 1000 })).toBe(600)
  expect(left({ raised: 1500, target: 1000 })).toBe(0)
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
