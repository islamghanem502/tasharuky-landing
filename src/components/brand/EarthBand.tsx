import { useId } from 'react'
import { cn } from '@/lib/utils'

// Brand strip: ploughed earth from Beit Lahia. Furrows, sprouts, seeds and a falling drop, repeated.
export default function EarthBand({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg aria-hidden="true" className={cn('block h-7 w-full', className)}>
      <defs>
        <pattern id={id} width="120" height="28" patternUnits="userSpaceOnUse">
          <rect width="120" height="28" fill="var(--color-earth)" />

          {/* mound with a sprout */}
          <path d="M2 28C8 15 36 15 42 28Z" fill="var(--color-clay)" />
          <path d="M9 28C14 21 30 21 35 28" fill="none" stroke="var(--color-earth)" strokeWidth="1.4" />
          <path d="M22 18V9" stroke="var(--color-leaf)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M22 12.5C18 12.5 16.5 9.5 16.8 7C20 7.3 22 9.5 22 12.5Z" fill="var(--color-leaf)" />
          <path d="M22 11C26 11 27.5 8 27.2 5.5C24 5.8 22 8 22 11Z" fill="var(--color-leaf)" />

          {/* seeds in a row */}
          <g fill="var(--color-sand)">
            <ellipse cx="52" cy="20" rx="1.6" ry="2.4" transform="rotate(-25 52 20)" />
            <ellipse cx="60" cy="20" rx="1.6" ry="2.4" transform="rotate(20 60 20)" />
            <ellipse cx="68" cy="20" rx="1.6" ry="2.4" transform="rotate(-15 68 20)" />
          </g>
          {/* drop above the seeds */}
          <path d="M60 4C60 4 57.6 7.3 57.6 9A2.4 2.4 0 0 0 62.4 9C62.4 7.3 60 4 60 4Z" fill="var(--color-sand)" />

          {/* ploughed furrows */}
          <path
            d="M80 24l6-16M89 24l6-16M98 24l6-16M107 24l6-16"
            stroke="var(--color-clay)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M78 26H116" stroke="var(--color-sand)" strokeWidth="1.2" strokeLinecap="round" opacity=".55" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
