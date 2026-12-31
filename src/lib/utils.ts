import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Merge class names; later Tailwind classes win.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 6400 -> "$6,400"
export const money = (value: number, currency: string) => currency + value.toLocaleString('en-US')

// Keeps the digits of a text, Arabic ones too: "٥٠ $" -> "50"
export const toDigits = (text: string) => text.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/\D/g, '')
