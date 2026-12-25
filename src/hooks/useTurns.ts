import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// Things that take turns by themselves while they are on screen. `hold` shows one and waits until `release`;
// `pick` shows one and ends the turns for good. With reduced motion nothing moves until picked.
export function useTurns<T extends Element>(count: number, seconds: number) {
  const ref = useRef<T>(null)
  const [turn, setTurn] = useState(0)
  const [visible, setVisible] = useState(false)
  const [held, setHeld] = useState(false)
  const [picked, setPicked] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    watch.observe(ref.current!)
    return () => watch.disconnect()
  }, [])

  const running = visible && !held && !picked && !reduced
  useEffect(() => {
    if (!running) return
    const next = setTimeout(() => setTurn((turn + 1) % count), seconds * 1000)
    return () => clearTimeout(next)
  }, [running, turn, count, seconds])

  return {
    ref,
    turn,
    hold: (i: number) => {
      setHeld(true)
      setTurn(i)
    },
    release: () => setHeld(false),
    pick: (i: number) => {
      setPicked(true)
      setTurn(i)
    },
  }
}
