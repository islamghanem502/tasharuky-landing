import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Merge class names; later Tailwind classes win.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 6400 -> "$6,400". The first character is an invisible mark that keeps the $ on the left in Arabic text.
export const money = (value: number, currency: string) => '\u200E' + currency + value.toLocaleString('en-US')

// 9600 of 15000 -> 64
export const percentOf = (raised: number, target: number) => Math.min(100, Math.floor((raised / target) * 100))

// 52498 -> 52,498
export const count = (value: number) => value.toLocaleString('en-US')

// "2026-11-09" -> "9 November 2026"
export const longDate = (day: string, locale: string) =>
  new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(day))
