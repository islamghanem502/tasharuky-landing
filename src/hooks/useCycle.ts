import { useEffect, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// Runs through phases by itself, then moves to the next item: `phases` holds how long each one lasts, in ms.
// With reduced motion it stays on the first item, in phase `still`.
export function useCycle(count: number, phases: readonly number[], still: number) {
  const reduced = useReducedMotion()
  const [{ active, phase }, setState] = useState({ active: 0, phase: 0 })

  useEffect(() => {
    if (reduced) return
    const timer = setTimeout(
      () => setState(phase + 1 < phases.length ? { active, phase: phase + 1 } : { active: (active + 1) % count, phase: 0 }),
      phases[phase],
    )
    return () => clearTimeout(timer)
  }, [active, count, phase, phases, reduced])

  return reduced ? { active: 0, phase: still, reduced } : { active, phase, reduced }
}
