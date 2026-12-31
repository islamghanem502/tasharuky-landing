import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Merge class names; later Tailwind classes win.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 6400 -> "$6,400"
export const money = (value: number, currency: string) => currency + value.toLocaleString('en-US')
