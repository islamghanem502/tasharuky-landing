import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Drop } from '@phosphor-icons/react'
import type { Slide } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { slides: Slide[]; className?: string }

const HOLD = 5500 // ms per photo

// One rounded photo on a deep green card set behind it. Photos crossfade and slowly settle from a
// small zoom. Below: the caption, and a dot per photo; the current dot fills while it waits
// (full while held).
export default function Slider({ slides, className }: Props) {
  const reduced = useReducedMotion()
  const { t } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const n = slides.length
  const running = !reduced && !paused && onScreen

  // hold while off screen, under the pointer or while a dot has focus
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const watch = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting))
    watch.observe(el)
    const hold = () => setPaused(true)
    const go = () => setPaused(false)
    const events = [
      ['mouseenter', hold],
      ['mouseleave', go],
      ['focusin', hold],
      ['focusout', go],
    ] as const
    events.forEach(([name, fn]) => el.addEventListener(name, fn))
    return () => {
      watch.disconnect()
      events.forEach(([name, fn]) => el.removeEventListener(name, fn))
    }
  }, [])

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setActive((active + 1) % n), HOLD)
    return () => clearTimeout(id)
  }, [active, running, n])

  return (
    <section ref={ref} aria-roledescription="carousel" aria-label={t.fromField} className={cn('relative aspect-[10/9] w-full', className)}>
      {/* the deep green card behind */}
      <span aria-hidden="true" className="absolute start-[7%] top-[9%] end-0 bottom-0 rounded-[32px] bg-deep sm:rounded-[40px]" />

      {/* the photo */}
      <div className="absolute start-0 top-0 end-[7%] bottom-[18%] overflow-hidden rounded-[28px] bg-forest shadow-lift motion-safe:animate-pop sm:rounded-[34px]">
        {slides.map((s, i) => (
          <img
            key={s.src}
            src={s.src.replace(/\.webp$/, '-800.webp')}
            srcSet={`${s.src.replace(/\.webp$/, '-800.webp')} 800w, ${s.src} 1600w`}
            sizes="(min-width: 1024px) 465px, 90vw"
            alt={i === active ? s.alt : ''}
            aria-hidden={i !== active}
            width={800}
            height={600}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'low'}
            style={{ objectPosition: s.focus }}
            className={cn(
              'absolute inset-0 size-full object-cover motion-safe:transition-[opacity,scale] motion-safe:ease-out',
              i === active ? 'scale-100 opacity-100 duration-[1.2s,7s]' : 'scale-[1.06] opacity-0 duration-[1.2s,0s] motion-safe:delay-[0s,1.2s]',
            )}
          />
        ))}
      </div>

      {/* caption and dots, on the green card under the photo */}
      <div className="absolute start-[7%] end-0 bottom-0 flex h-[18%] items-center justify-between gap-3 ps-5 pe-5 sm:ps-7 sm:pe-7">
        <p aria-live="polite" className="flex min-w-0 items-center gap-2 text-[13px] font-semibold text-white sm:text-sm">
          <Drop aria-hidden="true" weight="fill" className="size-4 shrink-0 text-gold" />
          <span className="truncate">{slides[active].caption}</span>
        </p>
        <div className="flex shrink-0 gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={t.showPhoto(s.caption)}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => setActive(i)}
              className="grid h-7 place-items-center"
            >
              <span
                aria-hidden="true"
                className={cn('relative block h-1.5 overflow-hidden rounded-full bg-white/30 transition-[width] duration-300', i === active ? 'w-7' : 'w-1.5')}
              >
                {i === active && (
                  <span
                    key={active}
                    className={cn('absolute inset-0 origin-left rounded-full bg-white rtl:origin-right', running && 'animate-[fill_var(--hold)_linear_both]')}
                    style={{ '--hold': `${HOLD}ms` } as CSSProperties}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
