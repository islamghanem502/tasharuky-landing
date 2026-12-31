import { useSyncExternalStore } from 'react'

const day = 86_400_000

function daysUntil(date: string) {
  const [year, month, dayOfMonth] = date.split('-').map(Number)
  const today = new Date().setHours(0, 0, 0, 0)
  const left = Math.round((new Date(year, month - 1, dayOfMonth).getTime() - today) / day)
  return left > 0 ? left : null
}

// Checks again every minute, for a page left open past midnight
function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 60_000)
  return () => clearInterval(timer)
}

// Whole days from today to a date (YYYY-MM-DD). Null once the date has come, and in the built HTML, which does not know
// the visitor's day.
export function useDaysUntil(date: string) {
  return useSyncExternalStore(
    subscribe,
    () => daysUntil(date),
    () => null,
  )
}
