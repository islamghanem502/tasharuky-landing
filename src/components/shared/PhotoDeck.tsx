import { useState } from 'react'
import type { Slide } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; className?: string }

// Place of each card by its distance from the top of the deck. The last one is on its way to the back.
const depth = [
  'z-30 translate-0 rotate-0 scale-100 opacity-100',
  'z-20 -translate-x-4 -translate-y-3.5 -rotate-3 scale-[.97] opacity-100',
  'z-10 -translate-x-8 -translate-y-7 -rotate-6 scale-[.94] opacity-100',
  'z-0 -translate-x-12 -translate-y-10 -rotate-[8deg] scale-[.9] opacity-0',
]

// A stack of printed photos. The top one moves to the back every few seconds.
// A thin bar per photo shows time left; hover, focus or the pause button stop it.
export default function PhotoDeck({ slides, className }: Props) {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const auto = !reduced && !paused
  const n = slides.length
  const next = () => setActive((a) => (a + 1) % n)

  return (
    <section aria-roledescription="معرض صور" aria-label="من الميدان" className={cn('group/deck flex flex-col', className)}>
      {/* deck */}
      <div className="relative flex-1">
        {slides.map((s, i) => {
          const d = Math.min((i - active + n) % n, depth.length - 1)
          const top = d === 0
          return (
            <figure
              key={s.src}
              aria-hidden={!top}
              className={cn(
                'absolute inset-0 overflow-hidden rounded-[22px] bg-paper p-2 shadow-[0_28px_60px_-24px_rgb(0_0_0/0.6)] transition-[translate,rotate,scale,opacity] duration-700 ease-soft',
                depth[d],
              )}
            >
              <img
                src={s.src}
                alt={s.alt}
                width={1600}
                height={1200}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                className={cn(
                  'size-full rounded-[16px] object-cover',
                  // slow push-in on the photo in front
                  top && auto ? 'scale-[1.06] transition-[scale] duration-[7s] ease-linear' : 'scale-100 transition-[scale] duration-700',
                )}
              />
            </figure>
          )
        })}
      </div>

      {/* caption and controls */}
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 text-cream">
        <p aria-live={auto ? 'off' : 'polite'} className="min-w-0 basis-full text-[15px] font-medium sm:flex-1 sm:basis-auto sm:truncate">
          <span className="me-2 font-display text-wheat tabular-nums">
            {String(active + 1).padStart(2, '0')}/{String(n).padStart(2, '0')}
          </span>
          {slides[active].caption}
        </p>

        <div className="flex shrink-0 items-center gap-1.5 max-sm:me-auto">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`الصورة ${i + 1}: ${s.caption}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
              className="relative h-6 w-8 before:absolute before:inset-x-0 before:top-1/2 before:h-[3px] before:-translate-y-1/2 before:rounded-full before:bg-cream/25"
            >
              <span
                key={i === active ? `on-${active}` : 'off'}
                aria-hidden="true"
                className={cn(
                  'absolute inset-x-0 top-1/2 h-[3px] origin-right -translate-y-1/2 rounded-full bg-wheat',
                  i < active || (i === active && !auto) ? 'scale-x-100' : 'scale-x-0',
                  // the timer holds while the pointer or focus is on the deck
                  i === active && auto && 'animate-progress group-focus-within/deck:pause group-hover/deck:pause',
                )}
                onAnimationEnd={i === active && auto ? next : undefined}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label={paused ? 'تشغيل' : 'إيقاف'}
          onClick={() => setPaused(!paused)}
          className={cn('grid size-9 shrink-0 place-items-center rounded-full border border-cream/30 hover:border-cream', reduced && 'hidden')}
        >
          <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
            {paused ? <path d="M3 1.5v9l7.5-4.5z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
          </svg>
        </button>
      </div>
    </section>
  )
}
