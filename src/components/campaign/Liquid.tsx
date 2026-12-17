import type { CSSProperties } from 'react'
import { useCountUp } from '@/hooks/useCountUp'

type Props = { value: number; label: string }

// Circle that fills to `value` % when seen, with a moving wave on top.
// The number changes color where the liquid line crosses it.
export default function Liquid({ value, label }: Props) {
  const { ref, values } = useCountUp<HTMLSpanElement>([value], 1600)
  const level = `${values[0]}%`

  return (
    <span ref={ref} className="relative size-16 flex-none overflow-hidden rounded-full bg-white" style={{ '--level': level } as CSSProperties}>
      <span className="absolute inset-x-0 bottom-0 h-(--level) bg-green-ink">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 8"
          preserveAspectRatio="none"
          className="absolute bottom-[calc(100%-1px)] left-0 h-1.5 w-[200%] fill-green-ink motion-safe:animate-wave"
        >
          <path d="M0 4Q15 0 30 4T60 4T90 4T120 4V8H0Z" />
        </svg>
      </span>
      <b
        aria-hidden="true"
        dir="ltr"
        className="absolute inset-0 grid place-items-center bg-[linear-gradient(to_top,#fff_var(--level),var(--color-green-ink)_var(--level))] bg-clip-text text-base font-extrabold text-transparent tabular-nums"
      >
        {level}
      </b>
      <span className="sr-only">{label}</span>
    </span>
  )
}
